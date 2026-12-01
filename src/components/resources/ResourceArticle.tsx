import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { JsonLd } from '@/components/JsonLd'
import { BlogBody, slugify } from './BlogBody'
import {
  AUTHOR,
  articleJsonLd,
  breadcrumbJsonLd,
  formatDate,
  getPost,
  postPath,
  postsIn,
  readingMinutes,
  SECTIONS,
  type ResourceSection,
} from '@/lib/resources'

export function resourceParams(section: ResourceSection) {
  return postsIn(section).map((p) => ({ slug: p.slug }))
}

export function resourceMetadata(section: ResourceSection, slug: string): Metadata {
  const post = getPost(section, slug)
  if (!post) return {}
  const path = postPath(post)
  return {
    title: post.draft ? `Draft: ${post.title}` : post.title,
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: path,
      siteName: 'Firmcraft',
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [AUTHOR.name],
      section: post.topic,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

export function ResourceArticle({ section, slug }: { section: ResourceSection; slug: string }) {
  const post = getPost(section, slug)
  if (!post) notFound()
  const sec = SECTIONS[section]

  const sections = post.body.filter(
    (b): b is Extract<typeof b, { type: 'h2' }> => b.type === 'h2',
  )
  const more = postsIn(section).filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <SiteHeader current="resources" />
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd data={breadcrumbJsonLd(section, post)} />
      <main className="marketing-inner blog-page">
        <article className="post" data-proposed-copy="resource-entry">
          <header className="page-hero post-hero">
            <div className="wrap">
              {post.draft ? (
                <p className="post-draft" role="note">
                  Draft for review. Not published, and hidden on firmcraft.ai until approved.
                </p>
              ) : null}
              <nav aria-label="Breadcrumb" className="post-crumbs">
                <Link href="/resources">Resources</Link>
                <span aria-hidden="true">/</span>
                <Link href={sec.path}>{sec.label}</Link>
                <span aria-hidden="true">/</span>
                <span>{post.topic}</span>
              </nav>
              <h1>{post.title}</h1>
              <p className="lede">{post.summary}</p>
              <div className="post-byline">
                <Image
                  src={AUTHOR.image}
                  alt=""
                  width={44}
                  height={44}
                  className="post-avatar"
                />
                <div>
                  <p className="post-author">
                    <Link href={AUTHOR.url} rel="author">
                      {AUTHOR.name}
                    </Link>
                    <span>{AUTHOR.role}</span>
                  </p>
                  <p className="post-meta">
                    <time dateTime={post.published}>{formatDate(post.published)}</time>
                    {post.updated !== post.published ? (
                      <>
                        <span aria-hidden="true">/</span>
                        <span>
                          Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                        </span>
                      </>
                    ) : null}
                    <span aria-hidden="true">/</span>
                    <span>{readingMinutes(post)} min read</span>
                  </p>
                </div>
              </div>
            </div>
          </header>

          <div className="wrap post-layout">
            {sections.length > 2 ? (
              <nav aria-label="In this post" className="post-toc">
                <p className="post-toc-head">In this post</p>
                <ol>
                  {sections.map((s) => (
                    <li key={s.text}>
                      <a href={`#${s.id ?? slugify(s.text)}`}>{s.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            <div className="post-body">
              <BlogBody blocks={post.body} />

              <aside className="post-about">
                <p className="post-about-head">About the author</p>
                <p>
                  {AUTHOR.name} is the founder and principal of Firmcraft. A University of Illinois
                  accountancy graduate, he trained in public accounting, then worked in finance and
                  operations at successful startups before building a career delivering ERP, finance
                  and industrial software to mid-market and enterprise companies. His focus is
                  software and automation that make businesses of every size more profitable.{' '}
                  <Link href="/about">More about Doyle</Link>.
                </p>
              </aside>

              {post.related?.length ? (
                <div className="post-related">
                  <p className="post-about-head">Related on firmcraft.ai</p>
                  <ul>
                    {post.related.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href}>{r.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </article>

        {more.length ? (
          <section className="sec post-more">
            <div className="wrap">
              <p className="eyebrow">More {sec.label.toLowerCase()}</p>
              <ul className="post-more-list">
                {more.map((p) => (
                  <li key={p.slug}>
                    <Link href={postPath(p)}>{p.title}</Link>
                    <span>{p.topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="sec" style={{ borderBottom: 'none' }}>
          <div className="wrap">
            <div className="cta-end">
              <h2>Start with the Diagnostic</h2>
              <p>
                Every Firmcraft engagement starts by measuring the work as it runs today, so the
                result can be compared with a real baseline.
              </p>
              <Link className="btn navy lg" href="/diagnostic">
                Book a call
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
