'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { DirectoryNode } from '@/lib/markdown'

interface SidebarProps {
  tree: DirectoryNode[]
}

function TreeNode({ node, depth = 0 }: { node: DirectoryNode; depth?: number }) {
  const pathname = usePathname()
  const href = '/' + node.slug.join('/')
  const isActive = pathname === href

  if (node.type === 'file') {
    return (
      <li>
        <Link
          href={href}
          className={`sidebar-link block truncate ${isActive ? 'active' : ''}`}
          style={{ paddingLeft: `${0.75 + depth * 1}rem` }}
        >
          {node.title ?? node.name}
        </Link>
      </li>
    )
  }

  return (
    <li>
      <div
        className="flex items-center gap-1 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mt-3 first:mt-0"
        style={{ paddingLeft: `${0.75 + depth * 1}rem` }}
      >
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
        </svg>
        {node.name}
      </div>
      {node.children && node.children.length > 0 && (
        <ul>
          {node.children.map((child) => (
            <TreeNode key={child.slug.join('/')} node={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export function Sidebar({ tree }: SidebarProps) {
  return (
    <aside className="w-64 shrink-0 hidden lg:block">
      <nav className="sticky top-20 max-h-[calc(100vh-5rem)] overflow-y-auto pr-2 py-4">
        <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          文章目录
        </p>
        <ul className="space-y-0.5">
          {tree.map((node) => (
            <TreeNode key={node.slug.join('/')} node={node} />
          ))}
        </ul>
      </nav>
    </aside>
  )
}
