import Link from 'next/link'
import type { Post } from '@/lib/markdown'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const href = '/' + post.slug.join('/')

  return (
    <article className="group p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 bg-white dark:bg-gray-900 hover:shadow-md transition-all">
      <Link href={href} className="block">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
          {post.frontmatter.title}
        </h2>

        {post.excerpt && (
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4">
            {post.excerpt}
          </p>
        )}

        <div className="flex items-center justify-between gap-4 mt-auto">
          <div className="flex flex-wrap gap-1.5">
            {post.frontmatter.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
              >
                {tag}
              </span>
            ))}
          </div>

          {post.frontmatter.date && (
            <time
              dateTime={post.frontmatter.date}
              className="text-xs text-gray-400 dark:text-gray-500 shrink-0"
            >
              {post.frontmatter.date}
            </time>
          )}
        </div>
      </Link>
    </article>
  )
}
