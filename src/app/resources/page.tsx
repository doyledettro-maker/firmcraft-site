import type { Metadata } from 'next'
import { withShare } from '@/lib/page-meta'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { JsonLd } from '@/components/JsonLd'
import { PostList } from '@/components/resources/PostList'
import { breadcrumbJsonLd, postsIn, RESOURCES_DESCRIPTION, resourcesJsonLd, SECTIONS } from '@/lib/resources'
import { EXISTING_GUIDES } from '@/lib/guides-existing'
import './resources.css'

export const metadata: Metadata = withShare({
  title: 'Resources',
  description: RESOURCES_DESCRIPTION,
  alternates: {
    canonical: '/resources',
    types: { 'application/rss+xml': [{ url: '/resources/feed.xml', title: 'Firmcraft Resources' }] },
  },
  openGraph: { title: 'Firmcraft Resources', description: RESOURCES_DESCRIPTION, url: '/resources', type: 'website' },
})

export default function ResourcesPage() {
  const insights = postsIn('insights').slice(0, 4)
  const guides = [
    ...postsIn('guides').map((p) => ({ href: `${SECTIONS.guides.path}/${p.slug}`, title: p.title })),
    ...EXISTING_GUIDES,
  ].slice(0, 5)
  return (
    <>
      <SiteHeader current="resources" />
      <JsonLd data={resourcesJsonLd()} />
      <JsonLd data={breadcrumbJsonLd()} />
      <main className="marketing-inner blog-page">
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">Resources</p>
            <h1>Resources</h1>
            <p className="lede">
              Material for finance and operations leaders at mid-size companies that run an ERP.
              Insights covers articles and the monthly model review. Guides covers documentation,
              how Firmcraft works, and checklists.
            </p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap res-grid">
            <div>
              <div className="res-head">
                <h2>Insights</h2>
                <p>{SECTIONS.insights.blurb}</p>
              </div>
              <PostList items={insights} />
              <p className="res-more">
                <Link href={SECTIONS.insights.path}>All insights</Link>
              </p>
            </div>
            <div>
              <div className="res-head">
                <h2>Guides</h2>
                <p>{SECTIONS.guides.blurb}</p>
              </div>
              <ul className="guide-list compact">
                {guides.map((g) => (
                  <li key={g.href}>
                    <h3>
                      <Link href={g.href}>{g.title}</Link>
                    </h3>
                  </li>
                ))}
              </ul>
              <p className="res-more">
                <Link href={SECTIONS.guides.path}>All guides</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
