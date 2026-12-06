import { NextResponse } from 'next/server'
import { getContact, updateContact } from '@/lib/db/contacts'
import { logCorrespondence } from '@/lib/db/correspondence'
import { verifyClickDestination } from '@/lib/outreach'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const FALLBACK_DESTINATION = 'https://firmcraft.ai'
// Links in emails sent before click signing (Dec 2026) stay usable for about
// two months, then unsigned links go to the fallback.
const UNSIGNED_LINKS_ACCEPTED_UNTIL = Date.parse('2027-02-15T00:00:00Z')

function safeDestination(raw: string | null): string {
  if (!raw) return FALLBACK_DESTINATION
  try {
    const u = new URL(raw)
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return FALLBACK_DESTINATION
    return u.toString()
  } catch {
    return FALLBACK_DESTINATION
  }
}

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const url = new URL(req.url)
  const requested = safeDestination(url.searchParams.get('u'))
  const signed = verifyClickDestination(params.id, requested, url.searchParams.get('s'))
  // Unsigned links: only links sent before signing existed. Those still
  // redirect for a real contact until UNSIGNED_LINKS_ACCEPTED_UNTIL, then
  // stop; anything else lands on the Firmcraft site instead of an arbitrary URL.
  const legacyWindowOpen = Date.now() < UNSIGNED_LINKS_ACCEPTED_UNTIL
  let destination = signed ? requested : FALLBACK_DESTINATION

  try {
    const contact = await getContact(params.id)
    if (contact && !signed && legacyWindowOpen) destination = requested
    if (contact) {
      const userAgent = req.headers.get('user-agent') ?? ''
      const ip =
        req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        req.headers.get('x-real-ip') ||
        null

      const now = new Date().toISOString()
      await logCorrespondence({
        contactId: contact.id,
        companyId: contact.companyId,
        type: 'email_clicked',
        metadata: { link_url: destination, user_agent: userAgent, ip },
        occurredAt: now,
      })

      const patch: Parameters<typeof updateContact>[1] = { clickedAt: now }
      if (!contact.openedAt) patch.openedAt = now
      if (contact.status === 'sent' || contact.status === 'opened' || contact.status === 'queued') {
        patch.status = 'clicked'
      }
      await updateContact(params.id, patch)
    }
  } catch {
    // Swallow — never block the redirect on tracking.
  }

  return NextResponse.redirect(destination, 302)
}
