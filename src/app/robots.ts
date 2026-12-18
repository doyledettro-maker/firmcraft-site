import type { MetadataRoute } from 'next'

// AI retrieval + training crawlers we explicitly welcome. For a services firm
// the site content IS the marketing — being known to the models is the point.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Bingbot',
  'Applebot-Extended',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Form plumbing. /get-started is not blocked here: it carries noindex, which
        // crawlers can only see if they are allowed to fetch it.
        disallow: ['/api/'],
      },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/' })),
    ],
    sitemap: 'https://firmcraft.ai/sitemap.xml',
  }
}
