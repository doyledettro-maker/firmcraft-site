import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { getPost, postsIn } from '@/lib/resources'

export const alt = 'Firmcraft Insights'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return postsIn('insights').map((p) => ({ slug: p.slug }))
}

const INK = '#13211B'
const PAPER = '#F5F7F3'
const GREEN = '#1F6A4A'
const DEEP = '#0F3D2B'
const MUTE = '#4E5D56'

export default async function PostOgImage({ params }: { params: { slug: string } }) {
  const post = getPost('insights', params.slug)
  const title = post?.title ?? 'Firmcraft Insights'
  const dir = join(process.cwd(), 'src/assets/fonts/ledger')
  const [display, body] = await Promise.all([
    readFile(join(dir, 'og-SchibstedGrotesk-800.ttf')),
    readFile(join(dir, 'og-IBMPlexSans-400.ttf')),
  ])
  const fontSize = title.length > 60 ? 64 : 76

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: PAPER,
          padding: '64px 84px',
          fontFamily: 'Plex',
          color: INK,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg width="48" height="48" viewBox="0 0 40 40" fill={DEEP}>
            <rect x="9" y="4" width="5" height="26" />
            <rect x="9" y="4" width="22" height="5" />
            <rect x="9" y="15" width="16" height="5" />
            <rect x="4" y="33" width="32" height="1.6" />
            <rect x="4" y="36.4" width="32" height="1.6" />
          </svg>
          <span style={{ fontFamily: 'Schibsted', fontSize: 40, letterSpacing: '-0.02em' }}>
            Firmcraft
          </span>
          <span style={{ fontSize: 24, color: MUTE, marginLeft: 12, letterSpacing: '0.08em' }}>
            INSIGHTS
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: '0.08em', color: MUTE }}>
            {(post?.topic ?? 'Notes').toUpperCase()}
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Schibsted',
              fontSize,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              marginTop: 18,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 22 }}>
            <span style={{ width: 420, height: 3, background: GREEN }} />
            <span style={{ width: 420, height: 3, background: GREEN }} />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: `2px solid ${INK}`,
            paddingTop: 22,
            fontSize: 24,
            color: MUTE,
          }}
        >
          <span>Doyle Dettro, Founder and Principal</span>
          <span>firmcraft.ai/resources</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Schibsted', data: display, style: 'normal' as const, weight: 800 as const },
        { name: 'Plex', data: body, style: 'normal' as const, weight: 400 as const },
      ],
    },
  )
}
