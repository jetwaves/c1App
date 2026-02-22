import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllTags } from '@/lib/markdown'

export const metadata: Metadata = {
  title: '标签',
  description: '按标签浏览文章',
}

export default function TagsPage() {
  const tags = getAllTags()

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        所有标签
        <span className="ml-3 text-lg font-normal text-gray-400">({tags.length})</span>
      </h1>

      {tags.length === 0 ? (
        <p className="text-gray-400">暂无标签</p>
      ) : (
        <div className="flex flex-wrap gap-3">
          {tags.map(({ tag, count }) => (
            <Link
              key={tag}
              href={`/tags/${tag}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-blue-300 dark:hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 transition-all"
            >
              <span className="font-medium">{tag}</span>
              <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 rounded-full px-2 py-0.5">
                {count}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
