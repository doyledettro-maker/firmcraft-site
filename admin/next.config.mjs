/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The back office and client apps must never appear in search results. A header
  // covers every response (pages, API, files), not only pages with a robots meta tag.
  // The public status page on status.firmcraft.ai is the one exception.
  async headers() {
    return [
      {
        source: '/:path*',
        missing: [{ type: 'host', value: 'status.firmcraft.ai' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
}

export default nextConfig
