import type { Metadata } from 'next'
import { getSearchIndex } from '@/lib/search-index'
import { SearchClient } from './SearchClient'

export const metadata: Metadata = {
  title: '搜索',
  description: '搜索所有文章',
}

export default function SearchPage() {
  const docs = getSearchIndex()

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">搜索文章</h1>
      <SearchClient docs={docs} />
    </div>
  )
}
