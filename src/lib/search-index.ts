import { getAllPosts } from './markdown'

export interface SearchDoc {
  id: number
  slug: string
  title: string
  description: string
  excerpt: string
  tags: string[]
  date: string
}

let cachedIndex: SearchDoc[] | null = null

export function getSearchIndex(): SearchDoc[] {
  if (cachedIndex) return cachedIndex

  const posts = getAllPosts()
  cachedIndex = posts.map((post, i) => ({
    id: i,
    slug: '/' + post.slug.join('/'),
    title: post.frontmatter.title,
    description: post.frontmatter.description ?? '',
    excerpt: post.excerpt,
    tags: post.frontmatter.tags ?? [],
    date: post.frontmatter.date,
  }))

  return cachedIndex
}
