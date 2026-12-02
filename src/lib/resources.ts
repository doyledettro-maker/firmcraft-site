/**
 * Firmcraft Resources: registry and helpers for the two parts of /resources.
 *   Insights (/resources/insights): articles and the monthly model review.
 *   Guides (/resources/guides): documentation, how Firmcraft works, checklists.
 *
 * Entries live in src/content/<section>/ as plain data (no MDX dependency). Body
 * paragraphs support one inline form, [link text](/path), rendered by
 * BlogBody. Copy rules from docs/marketing apply to every post: no prices,
 * no vendor or product names, no em dashes, firm voice, plain register, and
 * client figures only as confirmed by Doyle.
 */
import { measureBeforeYouBuild } from '@/content/insights/measure-an-ai-project-before-it-starts'
import { aiAndErpData } from '@/content/insights/using-ai-with-the-data-in-your-erp'
import { controlsForAgents } from '@/content/insights/controls-for-ai-agents-in-finance'
import { aiInTheClose } from '@/content/insights/where-ai-fits-in-the-month-end-close'
import { hoursSavedNotDollars } from '@/content/insights/hours-saved-are-not-dollars-saved'
import { waitOrBuild } from '@/content/insights/wait-for-erp-vendor-agents-or-build-now'
import { ownAtEnd } from '@/content/guides/what-you-should-own-when-an-ai-project-ends'
import { readinessScorecard } from '@/content/guides/ai-readiness-scorecard-for-erp-companies'
import { modelReview202612 } from '@/content/insights/model-review-2026-12'
import { portfolioPlaybook } from '@/content/insights/one-ai-playbook-across-different-erps'
import { postsToErp } from '@/content/insights/ai-that-posts-to-your-erp'
import { pilotsStall } from '@/content/insights/why-ai-pilots-never-reach-production'
import { spreadsheetClose } from '@/content/insights/the-spreadsheet-that-runs-the-close'
import { modelChanges } from '@/content/insights/when-the-ai-model-changes'
import { bottleneckNotModel } from '@/content/insights/the-bottleneck-is-rarely-the-model'

export const BLOG_BASE = 'https://firmcraft.ai'

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'note'; text: string }
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { type: 'checklist'; items: string[] }
  | { type: 'scorecard'; areas: ScorecardArea[] }

export type ScorecardArea = {
  id: string
  name: string
  statements: string[]
  /** What to do first when this is the lowest-scoring area. */
  fixFirst: string
}

export type ResourceSection = 'insights' | 'guides'

export const SECTIONS: Record<ResourceSection, { label: string; path: string; blurb: string }> = {
  insights: {
    label: 'Insights',
    path: '/resources/insights',
    blurb:
      'Articles on putting AI to work in finance and operations, and the monthly model review.',
  },
  guides: {
    label: 'Guides',
    path: '/resources/guides',
    blurb: 'Documentation, how Firmcraft works, and checklists to use before and during an engagement.',
  },
}

export type BlogPost = {
  slug: string
  section: ResourceSection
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
  /**
   * Unpublished draft for Doyle's review. Drafts render only on Vercel preview
   * deployments and in local development; production builds leave them out of
   * every list, the sitemap, the feed and the static routes (they 404).
   */
  draft?: boolean
}

/**
 * Fail closed: drafts appear only where we know we are not in production.
 * VERCEL_ENV is 'preview' on PR deployments and 'production' on firmcraft.ai;
 * any other build (Docker, CI, unknown) hides drafts.
 */
export const SHOW_DRAFTS =
  process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'

export const AUTHOR = {
  name: 'Doyle Dettro',
  role: 'Founder and Principal, Firmcraft',
  url: '/about',
  image: '/founder/doyle.jpg',
  personId: `${BLOG_BASE}/about#doyle-dettro`,
}

const ALL: BlogPost[] = [
  measureBeforeYouBuild,
  aiAndErpData,
  controlsForAgents,
  aiInTheClose,
  // Drafts for Doyle's review (hidden in production until draft is removed).
  hoursSavedNotDollars,
  waitOrBuild,
  ownAtEnd,
  readinessScorecard,
  modelReview202612,
  portfolioPlaybook,
  postsToErp,
  pilotsStall,
  spreadsheetClose,
  modelChanges,
  bottleneckNotModel,
]

/** Every visible entry, newest first; ties keep registry order. */
export const posts: BlogPost[] = ALL.filter((p) => SHOW_DRAFTS || !p.draft).sort((a, b) => b.published.localeCompare(a.published))

export function postsIn(section: ResourceSection) {
  return posts.filter((p) => p.section === section)
}

export function getPost(section: ResourceSection, slug: string): BlogPost | undefined {
  return posts.find((p) => p.section === section && p.slug === slug)
}

export function postPath(post: Pick<BlogPost, 'section' | 'slug'>) {
  return `${SECTIONS[post.section].path}/${post.slug}`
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
    .map((b) => {
      switch (b.type) {
        case 'ul':
        case 'ol':
        case 'checklist':
          return b.items.join(' ')
        case 'table':
          return [...b.head, ...b.rows.flat()].join(' ')
        case 'scorecard':
          return b.areas.map((a) => [a.name, ...a.statements, a.fixFirst].join(' ')).join(' ')
        default:
          return b.text
      }
    })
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
  const url = `${BLOG_BASE}${postPath(post)}`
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
    isPartOf: { '@id': `${BLOG_BASE}/resources#resources` },
  }
}

export const RESOURCES_DESCRIPTION =
  'Insights and guides from Firmcraft on putting AI to work inside the ERP and finance operations of mid-size companies.'

export function resourcesJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${BLOG_BASE}/resources#resources`,
    name: 'Firmcraft Resources',
    url: `${BLOG_BASE}/resources`,
    description: RESOURCES_DESCRIPTION,
    inLanguage: 'en-US',
    publisher: { '@id': `${BLOG_BASE}/#organization` },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      '@id': `${BLOG_BASE}${postPath(p)}#article`,
      headline: p.title,
      url: `${BLOG_BASE}${postPath(p)}`,
      datePublished: p.published,
      dateModified: p.updated,
      author: { '@id': AUTHOR.personId },
    })),
  }
}

export function breadcrumbJsonLd(section?: ResourceSection, post?: BlogPost) {
  const items = [
    { name: 'Home', item: BLOG_BASE },
    { name: 'Resources', item: `${BLOG_BASE}/resources` },
    ...(section
      ? [{ name: SECTIONS[section].label, item: `${BLOG_BASE}${SECTIONS[section].path}` }]
      : []),
    ...(post ? [{ name: post.title, item: `${BLOG_BASE}${postPath(post)}` }] : []),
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

/** Most recent change to any entry, for the /resources sitemap entries. */
export const BLOG_UPDATED = posts.map((p) => p.updated).sort().at(-1) ?? '2026-11-29'
