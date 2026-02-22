---
title: Tailwind CSS v4 新特性指南
date: 2026-02-20
tags: [css, tailwind, frontend]
description: 深入了解 Tailwind CSS v4 的重大变化：CSS-first 配置、新的颜色系统和性能提升。
---

# Tailwind CSS v4 新特性指南

Tailwind CSS v4 带来了许多令人兴奋的变化，最重要的是从 JS 配置转向了 CSS-first 配置。

## CSS-first 配置

不再需要 `tailwind.config.js`！所有配置都在 CSS 文件中完成：

```css
@import "tailwindcss";

@theme {
  --color-primary: oklch(0.55 0.2 264);
  --font-sans: "Inter", ui-sans-serif, system-ui;
}

@custom-variant dark (&:where(.dark, .dark *));
```

## 新的颜色系统

v4 使用 OKLCH 颜色空间，更加感知均匀：

```css
@theme {
  /* 主色调 */
  --color-brand-500: oklch(0.55 0.2 264);
  --color-brand-600: oklch(0.47 0.22 264);

  /* 语义色 */
  --color-success: oklch(0.65 0.15 142);
  --color-warning: oklch(0.75 0.15 80);
  --color-error: oklch(0.55 0.22 25);
}
```

## Vite 插件集成

v4 提供了原生 Vite 插件，无需 PostCSS：

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
})
```

## 性能提升

| 版本 | 冷启动 | 增量构建 |
|------|--------|----------|
| v3 | ~2.5s | ~200ms |
| v4 | ~0.3s | ~5ms |

大约 **10x** 的性能提升！

## 迁移注意事项

从 v3 迁移时需要注意：

1. 删除 `tailwind.config.js`，改用 CSS `@theme`
2. `@apply` 指令仍然支持，但推荐使用 CSS 变量
3. 暗色模式现在通过 `@custom-variant` 配置

详细迁移指南参见[官方文档](https://tailwindcss.com/docs/upgrade-guide)。
