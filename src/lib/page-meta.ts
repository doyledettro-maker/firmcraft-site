import type { Metadata } from 'next'

/**
 * Gives an inner page its own share card. Without this, Next.js reuses the
 * homepage's openGraph and twitter title/description from the root layout,
 * so every shared link looked like the homepage. Reads the page's own title,
 * description and canonical path.
 */
/** The site-wide share image (src/app/opengraph-image.tsx). A page that sets
 * its own openGraph loses the inherited image, so it is set here. */
const SHARE_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Firmcraft' }

export function withShare(meta: Metadata & { title: string; description: string }): Metadata {
  const shareTitle = `${meta.title} | Firmcraft`
  const canonical = meta.alternates?.canonical
  const url = typeof canonical === 'string' ? canonical : undefined
  return {
    ...meta,
    openGraph: {
      title: shareTitle,
      description: meta.description,
      ...(url ? { url } : {}),
      siteName: 'Firmcraft',
      locale: 'en_US',
      type: 'website',
      images: [SHARE_IMAGE],
      ...(meta.openGraph ?? {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description: meta.description,
      images: [SHARE_IMAGE.url],
      ...(meta.twitter ?? {}),
    },
  }
}
