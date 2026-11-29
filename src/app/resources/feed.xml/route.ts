import { AUTHOR, BLOG_BASE, BLOG_UPDATED, postPath, posts } from '@/lib/resources'

export const dynamic = 'force-static'

function esc(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const rfc822 = (iso: string) => new Date(`${iso}T12:00:00Z`).toUTCString()

export function GET() {
  const items = posts
    .map((p) => {
      const url = `${BLOG_BASE}${postPath(p)}`
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(p.published)}</pubDate>
      <dc:creator>${esc(AUTHOR.name)}</dc:creator>
      <category>${esc(p.topic)}</category>
      <description>${esc(p.description)}</description>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Firmcraft Resources</title>
    <link>${BLOG_BASE}/resources</link>
    <atom:link href="${BLOG_BASE}/resources/feed.xml" rel="self" type="application/rss+xml" />
    <description>Insights and guides from Firmcraft on putting AI to work inside the ERP and finance operations of mid-size companies.</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(BLOG_UPDATED)}</lastBuildDate>
${items}
  </channel>
</rss>
`
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
