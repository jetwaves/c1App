import type { Metadata } from 'next'
import { getPostsByTag, getAllTags } from '@/lib/markdown'
import { PostCard } from '@/components/PostCard'
import Link from 'next/link'

interface PageProps {
  params: Promise<{ tag: string }>
}

export async function generateStaticParams() {
  const tags = getAllTags()
  return tags.map(({ tag }) => ({ tag }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params
  return {
    title: `标签: ${tag}`,
    description: `所有标记为 "${tag}" 的文章`,
  }
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params
  const posts = getPostsByTag(tag)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-6">
        <Link href="/tags" className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          标签
        </Link>
        <span>/</span>
        <span className="text-gray-600 dark:text-gray-400">{tag}</span>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        #{tag}
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">共 {posts.length} 篇文章</p>

      {posts.length === 0 ? (
        <p className="text-gray-400">没有找到标记为 &ldquo;{tag}&rdquo; 的文章</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-1 xl:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug.join('/')} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
