import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { Resend } from 'resend'
import { getSupabaseAdmin } from '@/lib/supabase'

// Respondent sessions for the /get-started survey.
//
// One invitation link is shared by everyone at a company, so the email a
// person types is not proof of who they are. Each respondent gets a random
// session key in an httpOnly cookie when they first register; their private
// ("individual") answers can only be read or written with that cookie. On a
// new device, or for anyone typing an email that is already registered, we
// email a one-time resume link to that address instead of showing answers.

const COOKIE_PREFIX = 'fc_survey_'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 90 // 90 days
const RESUME_TTL_MS = 60 * 60 * 1000 // 1 hour

export function newKey(): string {
  return randomBytes(32).toString('base64url')
}

export function hashKey(key: string): string {
  return createHash('sha256').update(key).digest('hex')
}

function sameHash(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  return timingSafeEqual(Buffer.from(a), Buffer.from(b))
}

export function cookieName(token: string): string {
  // Tokens are like "ust-xxxx"; keep the cookie name to safe characters.
  return COOKIE_PREFIX + token.replace(/[^A-Za-z0-9_-]/g, '')
}

export function sessionCookieHeader(token: string, key: string): string {
  return [
    `${cookieName(token)}=${key}`,
    'Path=/',
    `Max-Age=${COOKIE_MAX_AGE}`,
    'HttpOnly',
    'Secure',
    'SameSite=Lax',
  ].join('; ')
}

function readCookie(req: Request, name: string): string | null {
  const header = req.headers.get('cookie') ?? ''
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=')
    if (k === name) return rest.join('=') || null
  }
  return null
}

/**
 * The email of the respondent this browser is signed in as for `token`, or
 * null. This is the only identity the survey API trusts.
 */
export async function sessionEmail(req: Request, token: string): Promise<string | null> {
  const key = readCookie(req, cookieName(token))
  if (!key) return null
  const { data, error } = await getSupabaseAdmin()
    .from('survey_respondents')
    .select('email, session_key_hash')
    .eq('token', token)
    .eq('session_key_hash', hashKey(key))
    .maybeSingle()
  if (error || !data?.session_key_hash) return null
  return sameHash(data.session_key_hash as string, hashKey(key)) ? (data.email as string) : null
}

/** Give a respondent a fresh session key; returns the key for the cookie. */
export async function startSession(token: string, email: string): Promise<string> {
  const key = newKey()
  const { error } = await getSupabaseAdmin()
    .from('survey_respondents')
    .update({ session_key_hash: hashKey(key), resume_key_hash: null, resume_expires_at: null })
    .eq('token', token)
    .eq('email', email)
  if (error) throw new Error(`startSession failed: ${error.message}`)
  return key
}

/** Email a one-time link that signs this respondent in on the device that opens it. */
export async function sendResumeLink(input: {
  token: string
  email: string
  companyName: string
  origin: string
}): Promise<void> {
  const key = newKey()
  const { error } = await getSupabaseAdmin()
    .from('survey_respondents')
    .update({
      resume_key_hash: hashKey(key),
      resume_expires_at: new Date(Date.now() + RESUME_TTL_MS).toISOString(),
    })
    .eq('token', input.token)
    .eq('email', input.email)
  if (error) throw new Error(`sendResumeLink failed: ${error.message}`)

  const link = `${input.origin}/api/get-started/resume?t=${encodeURIComponent(
    input.token,
  )}&k=${encodeURIComponent(key)}`

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[survey] RESEND_API_KEY not set; resume link not sent')
    return
  }
  const resend = new Resend(apiKey)
  const from = process.env.RESEND_FROM || 'notifications@skillcalibrate.com'
  const text = [
    `Someone (hopefully you) opened the ${input.companyName} onboarding survey with this email address.`,
    '',
    'To continue where you left off, open this link on the device you want to use. It works once and expires in one hour:',
    link,
    '',
    'If this was not you, you can ignore this email. Your answers stay private.',
  ].join('\n')
  const { error: sendError } = await resend.emails.send({
    from,
    to: input.email,
    subject: `Continue your ${input.companyName} survey`,
    text,
  })
  if (sendError) console.error('[survey] resume email failed', sendError)
}

/** Redeem a resume link. Returns the respondent's email if valid. */
export async function redeemResumeKey(token: string, key: string): Promise<string | null> {
  const { data, error } = await getSupabaseAdmin()
    .from('survey_respondents')
    .select('email, resume_key_hash, resume_expires_at')
    .eq('token', token)
    .eq('resume_key_hash', hashKey(key))
    .maybeSingle()
  if (error || !data?.resume_key_hash) return null
  if (!data.resume_expires_at || Date.parse(data.resume_expires_at as string) < Date.now()) {
    return null
  }
  return data.email as string
}
