import type { Metadata } from 'next'
import { withShare } from '@/lib/page-meta'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { JsonLd } from '@/components/JsonLd'
import { PostList } from '@/components/resources/PostList'
import { breadcrumbJsonLd, postsIn, SECTIONS } from '@/lib/resources'
import { EXISTING_GUIDES } from '@/lib/guides-existing'
import '../resources.css'

const DESCRIPTION =
  'Firmcraft Guides: documentation on how Firmcraft works, how client data is handled, and checklists to use before and during an AI engagement.'

export const metadata: Metadata = withShare({
  title: 'Guides',
  description: DESCRIPTION,
  alternates: { canonical: '/resources/guides' },
  openGraph: { title: 'Firmcraft Guides', description: DESCRIPTION, url: '/resources/guides', type: 'website' },
})

export default function GuidesPage() {
  const guides = postsIn('guides')
  return (
    <>
      <SiteHeader current="resources" />
      <JsonLd data={breadcrumbJsonLd('guides')} />
      <main className="marketing-inner blog-page">
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">
              <Link href="/resources">Resources</Link> / Guides
            </p>
            <h1>Guides</h1>
            <p className="lede">
              Documentation on how Firmcraft works and how client systems and data are handled, with
              checklists to use before and during an engagement.
            </p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            {guides.length ? <PostList items={guides} /> : null}
            <ul className="guide-list">
              {EXISTING_GUIDES.map((g) => (
                <li key={g.href}>
                  <h3>
                    <Link href={g.href}>{g.title}</Link>
                  </h3>
                  <p>{g.description}</p>
                </li>
              ))}
            </ul>
            <p className="res-foot">
              For articles and the monthly model review, see{' '}
              <Link href={SECTIONS.insights.path}>Insights</Link>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
