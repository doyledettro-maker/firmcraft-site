/**
 * Firmcraft blog: post registry and helpers.
 *
 * Posts live in src/content/blog/ as plain data (no MDX dependency). Body
 * paragraphs support one inline form, [link text](/path), rendered by
 * BlogBody. Copy rules from docs/marketing apply to every post: no prices,
 * no vendor or product names, no em dashes, firm voice, plain register, and
 * client figures only as confirmed by Doyle.
 */
import { measureBeforeYouBuild } from '@/content/blog/measure-an-ai-project-before-it-starts'
import { aiAndErpData } from '@/content/blog/using-ai-with-the-data-in-your-erp'
import { controlsForAgents } from '@/content/blog/controls-for-ai-agents-in-finance'
import { aiInTheClose } from '@/content/blog/where-ai-fits-in-the-month-end-close'

export const BLOG_BASE = 'https://firmcraft.ai'

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'note'; text: string }

export type BlogPost = {
  slug: string
  title: string
  /** Meta description and index summary; keep under about 160 characters. */
  description: string
  /** One-sentence direct answer shown under the title (answer-first for AI search). */
  summary: string
  /** ISO date (YYYY-MM-DD). Set to the ship date when the post goes live. */
  published: string
  /** ISO date; bump only when the content meaningfully changes. */
  updated: string
  topic: string
  keywords: string[]
  body: BlogBlock[]
  related?: { href: string; label: string }[]
}

export const AUTHOR = {
  name: 'Doyle Dettro',
  role: 'Founder and Principal, Firmcraft',
  url: '/about',
  image: '/founder/doyle.jpg',
  personId: `${BLOG_BASE}/about#doyle-dettro`,
}

const ALL: BlogPost[] = [measureBeforeYouBuild, aiAndErpData, controlsForAgents, aiInTheClose]

/** Newest first; ties keep registry order. */
export const posts: BlogPost[] = [...ALL].sort((a, b) => b.published.localeCompare(a.published))

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug)
}

export function postPath(slug: string) {
  return `/blog/${slug}`
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/** Plain text of a post, for word counts and feeds. */
export function postText(post: BlogPost) {
  return post.body
    .map((b) => ('text' in b ? b.text : b.items.join(' ')))
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
}

export function wordCount(post: BlogPost) {
  return postText(post).split(/\s+/).filter(Boolean).length
}

export function readingMinutes(post: BlogPost) {
  return Math.max(1, Math.round(wordCount(post) / 230))
}

export function articleJsonLd(post: BlogPost) {
  const url = `${BLOG_BASE}${postPath(post.slug)}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: 'en-US',
    articleSection: post.topic,
    keywords: post.keywords.join(', '),
    wordCount: wordCount(post),
    image: `${url}/opengraph-image`,
    author: {
      '@type': 'Person',
      '@id': AUTHOR.personId,
      name: AUTHOR.name,
      url: `${BLOG_BASE}${AUTHOR.url}`,
      jobTitle: AUTHOR.role,
    },
    publisher: { '@id': `${BLOG_BASE}/#organization` },
    isPartOf: { '@id': `${BLOG_BASE}/blog#blog` },
  }
}

export function blogJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${BLOG_BASE}/blog#blog`,
    name: 'Firmcraft blog',
    url: `${BLOG_BASE}/blog`,
    description:
      'Notes from Firmcraft on putting AI to work inside the ERP and finance operations of mid-size companies.',
    inLanguage: 'en-US',
    publisher: { '@id': `${BLOG_BASE}/#organization` },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      '@id': `${BLOG_BASE}${postPath(p.slug)}#article`,
      headline: p.title,
      url: `${BLOG_BASE}${postPath(p.slug)}`,
      datePublished: p.published,
      dateModified: p.updated,
      author: { '@id': AUTHOR.personId },
    })),
  }
}

export function breadcrumbJsonLd(post?: BlogPost) {
  const items = [
    { name: 'Home', item: BLOG_BASE },
    { name: 'Blog', item: `${BLOG_BASE}/blog` },
    ...(post ? [{ name: post.title, item: `${BLOG_BASE}${postPath(post.slug)}` }] : []),
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  }
}

/** Most recent change to any post, for the /blog sitemap entry. */
export const BLOG_UPDATED = posts.map((p) => p.updated).sort().at(-1) ?? '2026-12-01'
