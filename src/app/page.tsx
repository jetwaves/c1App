import { getAllPosts, getDirectoryTree } from '@/lib/markdown'
import { PostCard } from '@/components/PostCard'
import { Sidebar } from '@/components/Sidebar'

export default function HomePage() {
  const posts = getAllPosts()
  const tree = getDirectoryTree()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
      <Sidebar tree={tree} />

      <main className="flex-1 min-w-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">最近文章</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">共 {posts.length} 篇文章</p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">还没有文章</p>
            <p className="text-sm mt-2">在 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">content/</code> 目录下创建 Markdown 文件开始写作</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.slug.join('/')} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
