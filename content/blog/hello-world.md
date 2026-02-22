---
title: Hello World
date: 2026-02-21
tags: [intro, nextjs]
description: 欢迎来到我的博客！这是第一篇文章，介绍博客的功能和技术栈。
---

# Hello World

欢迎来到我的 Markdown 博客！这个博客使用 **Next.js 15** 构建，支持以下特性：

- Markdown 文件即内容（`content/` 目录结构即 URL 结构）
- 代码语法高亮（Shiki）
- 暗色模式
- 全文搜索（FlexSearch）
- 标签和分类

## 代码高亮示例

以下是一个 TypeScript 示例：

```typescript
interface Post {
  title: string
  date: string
  tags: string[]
}

async function getPosts(): Promise<Post[]> {
  const response = await fetch('/api/posts')
  return response.json()
}
```

也支持其他语言，比如 Python：

```python
def fibonacci(n: int) -> list[int]:
    """生成斐波那契数列"""
    if n <= 0:
        return []
    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq[:n]

print(fibonacci(10))
```

以及 Bash：

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build && npm start
```

## GFM 支持

支持 GitHub Flavored Markdown 的所有功能：

### 表格

| 功能 | 状态 |
|------|------|
| 代码高亮 | ✅ |
| 暗色模式 | ✅ |
| 搜索 | ✅ |
| 标签 | ✅ |

### 任务列表

- [x] 创建项目结构
- [x] 配置 Tailwind CSS v4
- [x] 集成 Shiki 代码高亮
- [ ] 添加评论功能
- [ ] RSS 订阅

### 引用块

> 好的代码应该像写作一样清晰——易读、易懂、易于维护。

## 总结

这是一个功能完整的 Markdown 博客系统，希望对你有帮助！
