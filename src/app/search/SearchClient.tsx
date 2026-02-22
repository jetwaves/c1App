'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import type { SearchDoc } from '@/lib/search-index'

interface SearchClientProps {
  docs: SearchDoc[]
}

export function SearchClient({ docs }: SearchClientProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchDoc[]>([])
  const [isReady, setIsReady] = useState(false)
  const indexRef = useRef<import('flexsearch').Index | null>(null)

  useEffect(() => {
    let cancelled = false

    import('flexsearch').then(({ default: FlexSearch }) => {
      if (cancelled) return

      const index = new FlexSearch.Index({
        tokenize: 'forward',
        resolution: 9,
      })

      docs.forEach((doc) => {
        const text = [doc.title, doc.description, doc.excerpt, doc.tags.join(' ')].join(' ')
        index.add(doc.id, text)
      })

      indexRef.current = index
      setIsReady(true)
    })

    return () => { cancelled = true }
  }, [docs])

  useEffect(() => {
    if (!isReady || !indexRef.current) return

    if (!query.trim()) {
      setResults([])
      return
    }

    const ids = indexRef.current.search(query, { limit: 20 }) as number[]
    const matched = ids.map((id) => docs[id]).filter(Boolean)
    setResults(matched)
  }, [query, isReady, docs])

  return (
    <div>
      <div className="relative mb-6">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isReady ? '搜索文章标题、内容或标签…' : '加载搜索索引…'}
          disabled={!isReady}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          autoFocus
        />
      </div>

      {query.trim() && isReady && (
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
          找到 {results.length} 个结果
        </p>
      )}

      {results.length > 0 && (
        <ul className="space-y-3">
          {results.map((doc) => (
            <li key={doc.id}>
              <Link
                href={doc.slug}
                className="block p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 bg-white dark:bg-gray-900 hover:shadow-md transition-all group"
              >
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {doc.title}
                </h3>
                {doc.description && (
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                    {doc.description}
                  </p>
                )}
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex flex-wrap gap-1">
                    {doc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 text-xs rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {doc.date && (
                    <span className="text-xs text-gray-400 dark:text-gray-500 ml-auto">{doc.date}</span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {query.trim() && isReady && results.length === 0 && (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <svg className="w-12 h-12 mx-auto mb-4 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
          </svg>
          <p>没有找到 &ldquo;{query}&rdquo; 相关的文章</p>
        </div>
      )}

      {!query.trim() && (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <p>输入关键词开始搜索</p>
          <p className="text-sm mt-1">支持搜索标题、描述、内容摘要和标签</p>
        </div>
      )}
    </div>
  )
}
