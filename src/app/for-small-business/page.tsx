import type { Metadata } from 'next'
import { withShare } from '@/lib/page-meta'
import Link from 'next/link'
import { SmallBusinessVideo } from '@/components/SmallBusinessVideo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'

// Small business is kept separate from the mid-market practice (Doyle, Dec 3, 2026).
// No prices on this page. Client results supplied by Doyle (Nov 28, 2026).
export const metadata: Metadata = withShare({
  title: 'Firmcraft for Small Business',
  description:
    'A managed AI agent for owner-led businesses, operated by Firmcraft, that takes quotes, contracts, invoices, scheduling and follow-up off the owner and staff.',
  alternates: { canonical: '/for-small-business' },
})

export default function ForSmallBusinessPage() {
  return (
    <>
      <SiteHeader current="for-small-business" ctaHref="/contact" />
      <main className="marketing-inner">
        <section className="page-hero">
          <div className="wrap">
            <h1>Firmcraft for small business</h1>
            <p className="lede">
              For owner-led businesses where paperwork is taking time away from the work itself.
              Firmcraft sets up an AI agent that handles routine administrative work, runs it for
              you, and changes it as your business changes.
            </p>
          </div>
        </section>

        <section className="sec smb-video-section">
          <div className="wrap">
            <SmallBusinessVideo />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="pkg-head">
              <h2>What it does</h2>
              <p>
                The agent works inside the tools you already use day to day: email, text, your
                calendar and your accounting software. It drafts and sends quotes, contracts and
                invoices, manages correspondence, schedules work and follows up on outstanding
                items. You approve what matters, often from your phone.
              </p>
              <p>
                Firmcraft operates it rather than installing it and handing it over. Setup,
                maintenance and changes are part of the service, so nobody on your staff has to
                look after software.
              </p>
            </div>
          </div>
        </section>

        <section className="sec surface-2">
          <div className="wrap">
            <div className="pkg-head">
              <h2>Results</h2>
              <h3>Rumble Bee Tree Service</h3>
              <p>
                The owner split his week between tree work, paperwork and hand-delivering
                contracts. Quotes, contracts and invoices now run through an AI agent on his phone,
                and his capacity for revenue work has tripled.
              </p>
              <h3>Dr. Sarah Carlson, Century Dental of Huntley</h3>
              <p>
                Insurance reimbursement work took up the receptionist and a dental assistant. Once
                Firmcraft introduced practical AI, Dr. Carlson automated it herself. Both staff
                returned to their core roles, so the practice did not have to hire two people, about
                $160,000 a year, and reimbursement cash now arrives 20 days sooner.
              </p>
              <h3>Drewitt Golf</h3>
              <p>
                Golf instruction from Brett Drewitt, a Korn Ferry Tour winner, in Jacksonville,
                Florida. Firmcraft fully automated marketing, lesson bookings and payment
                operations, and lesson revenue has grown 10x.
              </p>
              <p>
                More detail is in <Link href="/work">Selected Work</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="pkg-head">
              <h2>Who it suits</h2>
              <p>
                Owner-operated and small-team businesses where administrative work is absorbing
                time that should go to customers, and where there is no one on staff whose job is
                to set up and maintain software.
              </p>
              <p>
                Mid-market companies running an ERP are served through a separate practice that
                starts with <Link href="/diagnostic">the Diagnostic</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="sec" style={{ borderBottom: 'none' }}>
          <div className="wrap">
            <div className="cta-end">
              <h2>Talk about your business</h2>
              <Link className="btn navy lg" href="/contact">
                Get in touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
