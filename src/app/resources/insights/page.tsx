import type { Metadata } from 'next'
import { withShare } from '@/lib/page-meta'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { JsonLd } from '@/components/JsonLd'
import { PostList } from '@/components/resources/PostList'
import { breadcrumbJsonLd, postsIn, SECTIONS } from '@/lib/resources'
import '../resources.css'

const DESCRIPTION =
  'Firmcraft Insights: articles for finance and operations leaders at mid-size companies that run an ERP, and a monthly review of AI models for finance work.'

export const metadata: Metadata = withShare({
  title: 'Insights',
  description: DESCRIPTION,
  alternates: {
    canonical: '/resources/insights',
    types: { 'application/rss+xml': [{ url: '/resources/feed.xml', title: 'Firmcraft Resources' }] },
  },
  openGraph: { title: 'Firmcraft Insights', description: DESCRIPTION, url: '/resources/insights', type: 'website' },
})

export default function InsightsPage() {
  return (
    <>
      <SiteHeader current="resources" />
      <JsonLd data={breadcrumbJsonLd('insights')} />
      <main className="marketing-inner blog-page">
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">
              <Link href="/resources">Resources</Link> / Insights
            </p>
            <h1>Insights</h1>
            <p className="lede">
              Articles for finance and operations leaders at mid-size companies that run an ERP, and
              a monthly review of AI models judged for finance work. Each article describes how
              Firmcraft approaches a question that comes up in real engagements.
            </p>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <PostList items={postsIn('insights')} />
            <p className="res-foot">
              Looking for documentation and checklists? See <Link href={SECTIONS.guides.path}>Guides</Link>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
