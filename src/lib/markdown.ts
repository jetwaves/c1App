import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import rehypeShiki from '@shikijs/rehype'

const CONTENT_DIR = path.join(process.cwd(), 'content')

export interface PostFrontmatter {
  title: string
  date: string
  tags?: string[]
  description?: string
}

export interface Post {
  slug: string[]
  frontmatter: PostFrontmatter
  content: string
  excerpt: string
}

export interface PostWithHtml extends Post {
  html: string
}

export interface DirectoryNode {
  name: string
  slug: string[]
  type: 'file' | 'directory'
  title?: string
  children?: DirectoryNode[]
}

function extractExcerpt(content: string, maxLength = 200): string {
  // Remove frontmatter markers if present, strip markdown syntax
  const text = content
    .replace(/^---[\s\S]*?---\n/m, '')
    .replace(/#{1,6}\s+/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\n+/g, ' ')
    .trim()

  return text.length > maxLength ? text.slice(0, maxLength) + '…' : text
}

function getMdFiles(dir: string, base: string[] = []): string[][] {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const result: string[][] = []

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const sub = getMdFiles(path.join(dir, entry.name), [...base, entry.name])
      result.push(...sub)
    } else if (entry.name.endsWith('.md') && entry.name !== 'index.md') {
      result.push([...base, entry.name.replace(/\.md$/, '')])
    }
  }

  return result
}

function readPost(slugArr: string[]): Post | null {
  const filePath = path.join(CONTENT_DIR, ...slugArr) + '.md'
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)

  const frontmatter: PostFrontmatter = {
    title: data.title ?? slugArr[slugArr.length - 1],
    date: data.date ? String(data.date).slice(0, 10) : '',
    tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
    description: data.description ?? '',
  }

  return {
    slug: slugArr,
    frontmatter,
    content,
    excerpt: data.description ?? extractExcerpt(content),
  }
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(CONTENT_DIR)) return []

  const slugArrays = getMdFiles(CONTENT_DIR)
  const posts = slugArrays
    .map((slug) => readPost(slug))
    .filter((p): p is Post => p !== null)

  // Sort by date descending
  posts.sort((a, b) => {
    const da = a.frontmatter.date || ''
    const db = b.frontmatter.date || ''
    return db.localeCompare(da)
  })

  return posts
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((p) =>
    p.frontmatter.tags?.some((t) => t.toLowerCase() === tag.toLowerCase())
  )
}

export function getAllTags(): { tag: string; count: number }[] {
  const posts = getAllPosts()
  const map = new Map<string, number>()

  for (const post of posts) {
    for (const tag of post.frontmatter.tags ?? []) {
      map.set(tag, (map.get(tag) ?? 0) + 1)
    }
  }

  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
}

export async function getPostBySlug(slugArr: string[]): Promise<PostWithHtml | null> {
  const post = readPost(slugArr)
  if (!post) return null

  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeShiki, {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    })
    .use(rehypeStringify, { allowDangerousHtml: true })

  const result = await processor.process(post.content)

  return { ...post, html: String(result) }
}

export function generateStaticParams(): { slug: string[] }[] {
  if (!fs.existsSync(CONTENT_DIR)) return []
  return getMdFiles(CONTENT_DIR).map((slug) => ({ slug }))
}

function buildTree(dir: string, base: string[] = []): DirectoryNode[] {
  if (!fs.existsSync(dir)) return []

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const nodes: DirectoryNode[] = []

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue

    if (entry.isDirectory()) {
      const children = buildTree(path.join(dir, entry.name), [...base, entry.name])
      if (children.length > 0) {
        nodes.push({
          name: entry.name,
          slug: [...base, entry.name],
          type: 'directory',
          children,
        })
      }
    } else if (entry.name.endsWith('.md') && entry.name !== 'index.md') {
      const slugName = entry.name.replace(/\.md$/, '')
      const slug = [...base, slugName]
      const post = readPost(slug)
      nodes.push({
        name: slugName,
        slug,
        type: 'file',
        title: post?.frontmatter.title ?? slugName,
      })
    }
  }

  // Sort: directories first, then files, alphabetically
  nodes.sort((a, b) => {
    if (a.type !== b.type) return a.type === 'directory' ? -1 : 1
    return a.name.localeCompare(b.name)
  })

  return nodes
}

export function getDirectoryTree(): DirectoryNode[] {
  return buildTree(CONTENT_DIR)
}
