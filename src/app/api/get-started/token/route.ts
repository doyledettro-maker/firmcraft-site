import { NextResponse } from 'next/server'
import { fetchToken, fetchCompanyAnswers, fetchIndividualAnswers } from '@/lib/survey-tokens'
import { sessionEmail } from '@/lib/survey-session'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * GET /api/get-started/token?t=ust-xxx[&email=jane@acme.com]
 *
 * Validate a survey token. If `email` is provided and this browser holds that
 * respondent's session cookie, also returns their individual answers.
 */
export async function GET(req: Request) {
  const url = new URL(req.url)
  const token = url.searchParams.get('t')
  const email = url.searchParams.get('email')

  try {
    const status = await fetchToken(token)
    if (!status.ok) {
      return NextResponse.json(
        { ok: false, reason: status.reason },
        { status: status.reason === 'missing' ? 400 : 404 },
      )
    }

    const companyAnswers = await fetchCompanyAnswers(status.token.token)
    let individualAnswers: Record<string, string> = {}
    // Only this browser's own respondent: the query email alone proves nothing.
    if (email) {
      const signedInAs = await sessionEmail(req, status.token.token)
      if (signedInAs && signedInAs === email.trim().toLowerCase()) {
        individualAnswers = await fetchIndividualAnswers(status.token.token, signedInAs)
      }
    }

    return NextResponse.json({
      ok: true,
      token: status.token.token,
      companyName: status.token.company_name,
      companyAnswers,
      individualAnswers,
    })
  } catch (err) {
    console.error('[token] error', err)
    return NextResponse.json(
      { ok: false, reason: 'server', error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    )
  }
}
