import Link from 'next/link'
import { formatDate, postPath, readingMinutes, type BlogPost } from '@/lib/resources'

export function PostList({ items }: { items: BlogPost[] }) {
  return (
    <ol className="post-list">
      {items.map((post) => (
        <li key={post.slug} className="post-card">
          <p className="post-meta">
            {post.draft ? <span className="post-draft-tag">Draft</span> : null}
            <span>{post.topic}</span>
            <span aria-hidden="true">/</span>
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            <span aria-hidden="true">/</span>
            <span>{readingMinutes(post)} min read</span>
          </p>
          <h3>
            <Link href={postPath(post)}>{post.title}</Link>
          </h3>
          <p className="post-card-summary">{post.description}</p>
        </li>
      ))}
    </ol>
  )
}
