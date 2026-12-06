import { NextResponse } from 'next/server'
import { fetchToken } from '@/lib/survey-tokens'
import { redeemResumeKey, sessionCookieHeader, startSession } from '@/lib/survey-session'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * GET /api/get-started/resume?t=TOKEN&k=KEY
 *
 * Opened from the one-time email link. Signs this browser in as the
 * respondent the link was sent to, then sends them back to the survey.
 */
export async function GET(req: Request) {
  const url = new URL(req.url)
  const t = url.searchParams.get('t') ?? ''
  const k = url.searchParams.get('k') ?? ''
  const back = (state: 'ok' | 'expired') =>
    new URL(`/get-started?t=${encodeURIComponent(t)}&resume=${state}`, url.origin)

  if (!t || !k) return NextResponse.redirect(new URL('/get-started', url.origin), 303)

  try {
    const status = await fetchToken(t)
    if (!status.ok) return NextResponse.redirect(back('expired'), 303)
    const token = status.token.token
    const email = await redeemResumeKey(token, k)
    if (!email) return NextResponse.redirect(back('expired'), 303)
    const key = await startSession(token, email)
    const res = NextResponse.redirect(back('ok'), 303)
    res.headers.append('set-cookie', sessionCookieHeader(token, key))
    return res
  } catch (err) {
    console.error('[resume] error', err)
    return NextResponse.redirect(back('expired'), 303)
  }
}
