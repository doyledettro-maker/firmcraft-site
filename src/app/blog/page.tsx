import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { JsonLd } from '@/components/JsonLd'
import { blogJsonLd, breadcrumbJsonLd, formatDate, postPath, posts, readingMinutes } from '@/lib/blog'
import './blog.css'

const DESCRIPTION =
  'Notes from Firmcraft on putting AI to work inside the ERP and finance operations of mid-size companies: baselines, data, controls and the close.'

export const metadata: Metadata = {
  title: 'Blog',
  description: DESCRIPTION,
  alternates: {
    canonical: '/blog',
    types: { 'application/rss+xml': [{ url: '/blog/feed.xml', title: 'Firmcraft blog' }] },
  },
  openGraph: {
    title: 'Firmcraft blog',
    description: DESCRIPTION,
    url: '/blog',
    type: 'website',
  },
}

export default function BlogIndexPage() {
  return (
    <>
      <SiteHeader current="blog" />
      <JsonLd data={blogJsonLd()} />
      <JsonLd data={breadcrumbJsonLd()} />
      <main className="marketing-inner blog-page">
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">Blog</p>
            <h1>Notes on AI in finance and operations</h1>
            <p className="lede">
              Practical notes for finance and operations leaders at mid-size companies that run an
              ERP. Each post describes how Firmcraft approaches a question that comes up in real
              engagements.
            </p>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <ol className="post-list">
              {posts.map((post) => (
                <li key={post.slug} className="post-card">
                  <p className="post-meta">
                    <span>{post.topic}</span>
                    <span aria-hidden="true">/</span>
                    <time dateTime={post.published}>{formatDate(post.published)}</time>
                    <span aria-hidden="true">/</span>
                    <span>{readingMinutes(post)} min read</span>
                  </p>
                  <h2>
                    <Link href={postPath(post.slug)}>{post.title}</Link>
                  </h2>
                  <p className="post-card-summary">{post.description}</p>
                  <p className="post-card-link">
                    <Link href={postPath(post.slug)} aria-label={`Read: ${post.title}`}>
                      Read the post
                    </Link>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
