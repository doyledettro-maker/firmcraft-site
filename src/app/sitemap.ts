import type { MetadataRoute } from 'next'
import { BLOG_UPDATED, postPath, posts, postsIn } from '@/lib/resources'

const BASE = 'https://firmcraft.ai'

// lastModified must reflect real content changes — search engines ignore the
// field entirely once it's provably wrong (e.g. "today" on every fetch).
// Bump a route's date when its content meaningfully changes.
const ROUTES: { path: string; priority: number; lastModified: string }[] = [
  { path: '/', priority: 1, lastModified: '2026-11-28' },
  { path: '/diagnostic', priority: 0.9, lastModified: '2026-11-28' },
  { path: '/advisory', priority: 0.9, lastModified: '2026-10-27' },
  { path: '/how-we-work', priority: 0.9, lastModified: '2026-09-19' },
  { path: '/sovereignty', priority: 0.8, lastModified: '2026-09-19' },
  { path: '/adaptable-software', priority: 0.8, lastModified: '2026-10-27' },
  { path: '/commissioned-software', priority: 0.8, lastModified: '2026-10-27' },
  { path: '/managed-ai-services', priority: 0.9, lastModified: '2026-11-05' },
  { path: '/partners', priority: 0.8, lastModified: '2026-11-26' },
  { path: '/ai-implementation-options', priority: 0.7, lastModified: '2026-11-26' },
  { path: '/for-small-business', priority: 0.8, lastModified: '2026-09-19' },
  { path: '/work', priority: 0.8, lastModified: '2026-11-26' },
  { path: '/about', priority: 0.8, lastModified: '2026-11-26' },
  { path: '/resources', priority: 0.7, lastModified: BLOG_UPDATED },
  { path: '/resources/insights', priority: 0.7, lastModified: BLOG_UPDATED },
  { path: '/resources/guides', priority: 0.6, lastModified: postsIn('guides').map((p) => p.updated).sort().at(-1) ?? BLOG_UPDATED },
  ...posts.map((p) => ({ path: postPath(p), priority: 0.6, lastModified: p.updated })),
  { path: '/contact', priority: 0.6, lastModified: '2026-09-19' },
  { path: '/privacy', priority: 0.3, lastModified: '2026-06-12' },
  { path: '/terms', priority: 0.3, lastModified: '2026-06-12' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority, lastModified }) => ({
    url: `${BASE}${path === '/' ? '' : path}`,
    lastModified: new Date(lastModified),
    changeFrequency: 'monthly',
    priority,
  }))
}
