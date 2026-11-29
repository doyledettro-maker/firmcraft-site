import Link from 'next/link'
import type { ReactNode } from 'react'
import type { BlogBlock } from '@/lib/resources'
import { Scorecard } from './Scorecard'

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

/** Renders a paragraph's text, turning [label](href) into links. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of Array.from(text.matchAll(LINK))) {
    const [whole, label, href] = m
    const at = m.index ?? 0
    if (at > last) out.push(text.slice(last, at))
    out.push(
      href.startsWith('/') ? (
        <Link key={`${at}-${href}`} href={href}>
          {label}
        </Link>
      ) : (
        <a key={`${at}-${href}`} href={href} rel="noopener">
          {label}
        </a>
      ),
    )
    last = at + whole.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function BlogBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return (
              <h2 key={i} id={b.id ?? slugify(b.text)}>
                {b.text}
              </h2>
            )
          case 'h3':
            return <h3 key={i}>{b.text}</h3>
          case 'ul':
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>{inline(it)}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>{inline(it)}</li>
                ))}
              </ol>
            )
          case 'checklist':
            return (
              <ul key={i} className="post-checklist">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <span className="post-box" aria-hidden="true" />
                    <span>{inline(it)}</span>
                  </li>
                ))}
              </ul>
            )
          case 'table':
            return (
              <div key={i} className="post-table-wrap">
                <table className="post-table">
                  {b.caption ? <caption>{b.caption}</caption> : null}
                  <thead>
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) =>
                          k === 0 ? (
                            <th key={k} scope="row">
                              {inline(c)}
                            </th>
                          ) : (
                            <td key={k}>{inline(c)}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'scorecard':
            return <Scorecard key={i} areas={b.areas} />
          case 'note':
            return (
              <aside key={i} className="post-note">
                <p>{inline(b.text)}</p>
              </aside>
            )
          default:
            return <p key={i}>{inline(b.text)}</p>
        }
      })}
    </>
  )
}
