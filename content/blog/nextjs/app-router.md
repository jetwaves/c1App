---
title: Next.js App Router 深度解析
date: 2026-02-19
tags: [nextjs, react, web]
description: 全面了解 Next.js 15 App Router 的工作原理，包括 Server Components、Streaming 和嵌套布局。
---

# Next.js App Router 深度解析

Next.js 15 的 App Router 是对传统 Pages Router 的全面升级，基于 React Server Components 构建。

## Server Components vs Client Components

默认情况下，`app/` 目录下的所有组件都是 **Server Components**：

```tsx
// app/page.tsx - Server Component（默认）
import { getAllPosts } from '@/lib/markdown'

export default async function HomePage() {
  // 直接在服务端读取文件，无需 API
  const posts = getAllPosts()

  return (
    <main>
      {posts.map(post => (
        <article key={post.slug.join('/')}>
          <h2>{post.frontmatter.title}</h2>
        </article>
      ))}
    </main>
  )
}
```

需要交互时，使用 `'use client'` 指令：

```tsx
'use client'

import { useState } from 'react'

export function SearchInput() {
  const [query, setQuery] = useState('')

  return (
    <input
      value={query}
      onChange={e => setQuery(e.target.value)}
      placeholder="搜索文章..."
    />
  )
}
```

## 嵌套布局

App Router 支持嵌套布局，每个目录可以有自己的 `layout.tsx`：

```
app/
├── layout.tsx        # 根布局（HTML shell）
├── page.tsx          # 首页
└── blog/
    ├── layout.tsx    # 博客专属布局（侧边栏等）
    └── [slug]/
        └── page.tsx  # 博客文章页面
```

## generateStaticParams

静态生成动态路由：

```typescript
export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map(post => ({ slug: post.slug }))
}
```

## Streaming 和 Suspense

```tsx
import { Suspense } from 'react'

export default function Page() {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <SlowComponent />
    </Suspense>
  )
}
```

## 总结

App Router 提供了更好的性能、更强的数据获取模式和更优雅的代码组织方式。
