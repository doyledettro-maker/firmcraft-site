import { NextResponse } from 'next/server'
import {
  fetchToken,
  upsertRespondent,
  fetchCompanyAnswers,
  fetchIndividualAnswers,
} from '@/lib/survey-tokens'
import { getSupabaseAdmin } from '@/lib/supabase'
import { sendResumeLink, sessionCookieHeader, sessionEmail, startSession } from '@/lib/survey-session'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Body = { token: string; email: string; name: string; role: string }

function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
}

function isValid(b: unknown): b is Body {
  if (!b || typeof b !== 'object') return false
  const o = b as Record<string, unknown>
  return (
    typeof o.token === 'string' &&
    typeof o.email === 'string' &&
    typeof o.name === 'string' &&
    typeof o.role === 'string'
  )
}

/**
 * POST /api/get-started/respondent
 * Body: { token, email, name, role }
 *
 * Creates (or refreshes) a respondent record for this token+email combo.
 * Returns the company answers and this respondent's individual answers.
 */
export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }
  if (!isValid(body)) {
    return NextResponse.json(
      { error: 'token, email, name, and role are required.' },
      { status: 400 },
    )
  }
  if (!body.name.trim() || !body.role.trim()) {
    return NextResponse.json(
      { error: 'Name and role are required.' },
      { status: 400 },
    )
  }
  if (!isEmail(body.email.trim())) {
    return NextResponse.json(
      { error: 'A valid email is required.' },
      { status: 400 },
    )
  }

  try {
    const status = await fetchToken(body.token)
    if (!status.ok) {
      return NextResponse.json({ error: `Invitation ${status.reason}.` }, { status: 404 })
    }

    const token = status.token.token
    const email = body.email.trim().toLowerCase()
    const signedInAs = await sessionEmail(req, token)

    // Typing an email that is already registered, from a browser that isn't
    // signed in as that person, must not reveal or take over their answers:
    // email them a one-time link instead.
    if (signedInAs !== email) {
      const { data: existing, error: lookupError } = await getSupabaseAdmin()
        .from('survey_respondents')
        .select('email')
        .eq('token', token)
        .eq('email', email)
        .maybeSingle()
      if (lookupError) throw new Error(`respondent lookup failed: ${lookupError.message}`)
      if (existing) {
        await sendResumeLink({
          token,
          email,
          companyName: status.token.company_name,
          origin: new URL(req.url).origin,
        })
        return NextResponse.json({ ok: true, verify: true, email })
      }
    }

    const respondent = await upsertRespondent({
      token,
      email,
      name: body.name,
      role: body.role,
    })
    const key = signedInAs === email ? null : await startSession(token, email)

    const companyAnswers = await fetchCompanyAnswers(token)
    const individualAnswers = await fetchIndividualAnswers(token, respondent.email)

    const res = NextResponse.json({
      ok: true,
      respondent: { email: respondent.email, name: respondent.name, role: respondent.role },
      companyName: status.token.company_name,
      companyAnswers,
      individualAnswers,
    })
    if (key) res.headers.append('set-cookie', sessionCookieHeader(token, key))
    return res
  } catch (err) {
    console.error('[respondent] error', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    )
  }
}
