import { NextResponse } from 'next/server'
import { clerkClient } from '@clerk/nextjs/server'
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase'
import { isStaffUser } from '@/lib/staff'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// POST /api/mobile/code-login — employee-code sign-in for the Firmcraft Work
// mobile app (see firmcraft-mobile/docs/employee-code-login.md).
//
// Body { code: "1001" } → finds the Clerk user whose
// private_metadata.employee_code matches and returns a 60-second single-use
// sign-in token. The app exchanges it with signIn.create({ strategy:
// 'ticket' }), so no password ever transits this route and a stolen response
// is useless after a minute. Public in middleware; the gates here are the
// throttle below plus the fact that a valid code yields only a token that
// Clerk itself still has to validate.

// 6 digits only. 4-digit codes were retired Dec 2026 (too easy to guess);
// the mobile app's keypad already accepts up to 6.
const CODE_RE = /^\d{6}$/
const TOKEN_TTL_SECONDS = 60
// Success and failure take at least this long, so response time doesn't
// reveal whether a guessed code exists.
const MIN_RESPONSE_MS = 400

// CORS. Native Expo builds use React Native networking and ignore CORS
// entirely, but the same code runs under Expo web (and any browser-based test
// harness), where the preflight must pass or fetch() throws before the request
// is ever sent. The endpoint only mints a 60-second single-use sign-in token
// from a body-supplied code — no cookies, no Authorization header, nothing
// ambient — so `*` is safe here (and required, since credentials aren't used).
const CORS_HEADERS: Record<string, string> = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'POST, OPTIONS',
  'access-control-allow-headers': 'content-type',
  'access-control-max-age': '86400',
}

// Explicit preflight handler so the response carries the CORS headers above.
// (Next's auto-generated OPTIONS answers 204 but without them.)
export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
}

// Sliding-window throttle. In-memory, so it's per serverless instance and
// resets on cold start. It is the first, cheap layer; the durable limit below
// is the real one.
const WINDOW_MS = 60_000
const MAX_PER_IP = 8
const MAX_GLOBAL = 30
const attemptsByIp = new Map<string, number[]>()
let globalAttempts: number[] = []

function throttled(ip: string): boolean {
  const now = Date.now()
  globalAttempts = globalAttempts.filter((t) => now - t < WINDOW_MS)
  const forIp = (attemptsByIp.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (globalAttempts.length >= MAX_GLOBAL || forIp.length >= MAX_PER_IP) return true
  globalAttempts.push(now)
  forIp.push(now)
  attemptsByIp.set(ip, forIp)
  // Don't let the map grow unboundedly across a long-lived instance.
  if (attemptsByIp.size > 1000) attemptsByIp.clear()
  return false
}

// Durable limit, shared by every serverless instance: failed attempts are
// recorded in public.code_login_attempts (migration 20261206000000) and
// counted over a 15-minute window, per IP and across all IPs. If the table isn't there yet (migration not applied) the
// route logs it and falls back to the in-memory throttle above.
const DURABLE_WINDOW_MS = 15 * 60_000
const DURABLE_MAX_FAILS_PER_IP = 10
// High enough that a stranger can't lock every technician out by sending a
// few bad codes; low enough to keep a distributed search to ~14k guesses/day
// over 1,000,000 codes.
const DURABLE_MAX_FAILS_GLOBAL = 150

/**
 * Record this attempt as a failure FIRST, then count, so a burst of
 * concurrent requests can't all pass the check before any of them is written.
 * Returns the row id (to mark success later) and whether the caller is over
 * the limit. Fails open to the in-memory throttle if the table is missing.
 */
async function reserveAttempt(ip: string): Promise<{ id: number | null; throttled: boolean }> {
  if (!isSupabaseConfigured()) return { id: null, throttled: false }
  try {
    const db = getSupabaseAdmin()
    const inserted = await db
      .from('code_login_attempts')
      .insert({ ip, succeeded: false })
      .select('id')
      .single()
    if (inserted.error) {
      console.error('[code-login] durable throttle unavailable', inserted.error)
      return { id: null, throttled: false }
    }
    const since = new Date(Date.now() - DURABLE_WINDOW_MS).toISOString()
    const [global, perIp] = await Promise.all([
      db
        .from('code_login_attempts')
        .select('id', { count: 'exact', head: true })
        .eq('succeeded', false)
        .gte('created_at', since),
      db
        .from('code_login_attempts')
        .select('id', { count: 'exact', head: true })
        .eq('succeeded', false)
        .eq('ip', ip)
        .gte('created_at', since),
    ])
    if (global.error || perIp.error) {
      console.error('[code-login] durable throttle unavailable', global.error ?? perIp.error)
      return { id: inserted.data.id as number, throttled: false }
    }
    // Counts include this attempt, hence ">".
    const throttled =
      (global.count ?? 0) > DURABLE_MAX_FAILS_GLOBAL ||
      (perIp.count ?? 0) > DURABLE_MAX_FAILS_PER_IP
    return { id: inserted.data.id as number, throttled }
  } catch (err) {
    console.error('[code-login] durable throttle unavailable', err)
    return { id: null, throttled: false }
  }
}

async function markSucceeded(id: number | null): Promise<void> {
  if (id === null) return
  try {
    const { error } = await getSupabaseAdmin()
      .from('code_login_attempts')
      .update({ succeeded: true })
      .eq('id', id)
    if (error) console.error('[code-login] could not mark attempt succeeded', error)
  } catch (err) {
    console.error('[code-login] could not mark attempt succeeded', err)
  }
}

async function findUserIdByCode(code: string): Promise<string | null> {
  const client = await clerkClient()
  // Backend API can't filter on metadata, so scan. One request covers the
  // first 250 users; paginate beyond that. Swap to a lookup table if the
  // roster ever makes this slow.
  for (let offset = 0; ; offset += 250) {
    const page = await client.users.getUserList({ limit: 250, offset })
    const match = page.data.find(
      (u) => (u.privateMetadata as Record<string, unknown>).employee_code === code,
    )
    if (match) return match.id
    if (page.data.length < 250) return null
  }
}

export async function POST(req: Request) {
  const started = Date.now()
  const respond = async (body: object, status: number) => {
    const elapsed = Date.now() - started
    if (elapsed < MIN_RESPONSE_MS) {
      await new Promise((r) => setTimeout(r, MIN_RESPONSE_MS - elapsed))
    }
    return NextResponse.json(body, {
      status,
      headers: { 'cache-control': 'no-store, max-age=0', ...CORS_HEADERS },
    })
  }

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (throttled(ip)) {
    return respond({ error: 'Too many attempts. Wait a few minutes and try again.' }, 429)
  }
  const attempt = await reserveAttempt(ip)
  if (attempt.throttled) {
    return respond({ error: 'Too many attempts. Wait a few minutes and try again.' }, 429)
  }

  let code = ''
  try {
    const body = (await req.json()) as { code?: unknown }
    if (typeof body.code === 'string') code = body.code.trim()
  } catch {
    // fall through — malformed body gets the same generic 401 as a bad code
  }

  try {
    const userId = CODE_RE.test(code) ? await findUserIdByCode(code) : null
    // Staff accounts never sign in by code: a guessed code would otherwise open
    // the back office. Treated exactly like an unknown code.
    if (!userId || isStaffUser(userId)) {
      console.warn(`[code-login] rejected attempt from ${ip}`)
      return respond({ error: 'Code not recognized' }, 401)
    }
    await markSucceeded(attempt.id)

    const client = await clerkClient()
    const token = await client.signInTokens.createSignInToken({
      userId,
      expiresInSeconds: TOKEN_TTL_SECONDS,
    })
    console.log(`[code-login] issued sign-in token for ${userId}`)
    return respond({ token: token.token }, 200)
  } catch (err) {
    console.error('[code-login] error', err)
    return respond({ error: 'Sign-in is unavailable right now. Try again shortly.' }, 503)
  }
}
