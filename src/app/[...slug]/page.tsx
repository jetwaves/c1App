import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getPostBySlug, getDirectoryTree, generateStaticParams as getParams } from '@/lib/markdown'
import { Sidebar } from '@/components/Sidebar'
import Link from 'next/link'

interface PageProps {
  params: Promise<{ slug: string[] }>
}

export async function generateStaticParams() {
  return getParams()
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description ?? post.excerpt,
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const tree = getDirectoryTree()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
      <Sidebar tree={tree} />

      <main className="flex-1 min-w-0 max-w-3xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-400 dark:text-gray-500 mb-6">
          <Link href="/" className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">首页</Link>
          {post.slug.slice(0, -1).map((part, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span>/</span>
              <span className="capitalize">{part}</span>
            </span>
          ))}
          <span>/</span>
          <span className="text-gray-600 dark:text-gray-400 truncate">{post.frontmatter.title}</span>
        </nav>

        {/* Article header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 leading-tight">
            {post.frontmatter.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mt-4">
            {post.frontmatter.date && (
              <time
                dateTime={post.frontmatter.date}
                className="text-sm text-gray-400 dark:text-gray-500"
              >
                {post.frontmatter.date}
              </time>
            )}

            <div className="flex flex-wrap gap-1.5">
              {post.frontmatter.tags?.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tag}`}
                  className="px-2 py-0.5 text-xs rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {post.frontmatter.description && (
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 leading-relaxed">
              {post.frontmatter.description}
            </p>
          )}
        </header>

        <hr className="border-gray-200 dark:border-gray-800 mb-8" />

        {/* Article content */}
        <article
          className="prose prose-gray dark:prose-invert prose-lg max-w-none
            prose-headings:font-semibold
            prose-a:text-blue-600 dark:prose-a:text-blue-400
            prose-code:before:content-none prose-code:after:content-none
            prose-pre:bg-gray-50 dark:prose-pre:bg-gray-900
            prose-pre:border prose-pre:border-gray-200 dark:prose-pre:border-gray-800"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        {/* Footer navigation */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            返回首页
          </Link>
        </div>
      </main>
    </div>
  )
}
