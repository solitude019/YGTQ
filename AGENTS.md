# 项目上下文

## 项目概述

YGTQ Sports 海外独立站 — 北京昱果天启贸易有限公司（Beijing Yuguo Tianqi Trading Co., Ltd.）的 B2B 外贸独立站，主营 Pickleball、Ice Hockey、Beach Tennis 等体育用品。

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React

## 目录结构

```
├── public/                 # 静态资源
├── scripts/                # 构建与启动脚本
├── src/
│   ├── app/                # 页面路由与布局
│   │   ├── page.tsx        # 首页（Hero + 产品 + 关于 + 评价 + CTA）
│   │   ├── products/page.tsx  # 产品列表页（分类筛选 + 网格/列表视图）
│   │   ├── about/page.tsx  # 关于我们（公司介绍 + 工厂 + 里程碑 + 市场）
│   │   ├── contact/page.tsx # 联系我们（表单 + 联系信息 + 服务能力）
│   │   ├── layout.tsx      # 根布局（Header + Footer）
│   │   └── globals.css     # 全局样式与品牌色定义
│   ├── components/
│   │   ├── ui/             # Shadcn UI 组件库
│   │   ├── header.tsx      # 顶部导航栏（含移动端菜单）
│   │   └── footer.tsx      # 页脚（链接 + 联系方式 + 社交媒体）
│   ├── hooks/              # 自定义 Hooks
│   ├── lib/
│   │   ├── utils.ts        # 通用工具函数 (cn)
│   │   └── site-data.ts    # 站点数据（公司信息、产品、轮播图）
│   └── server.ts           # 自定义服务端入口
├── next.config.ts          # Next.js 配置
├── package.json            # 项目依赖管理
└── tsconfig.json           # TypeScript 配置
```

## 品牌设计

- **主色**: 深蓝 #1B3A5C — 传达专业与信任
- **强调色**: 橙色 #E8763A — 运动活力感，用于 CTA 和重点信息
- 详见 DESIGN.md

## 关键数据源

- 产品和公司信息定义在 `src/lib/site-data.ts`
- 产品图片引用自 Alibaba CDN（alicdn.com）
- 修改产品/公司信息只需编辑 site-data.ts

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。

## 开发规范

### 编码规范

- 默认按 TypeScript `strict` 心智写代码；优先复用当前作用域已声明的变量、函数、类型和导入，禁止引用未声明标识符或拼错变量名。
- 禁止隐式 `any` 和 `as any`；函数参数、返回值、解构项、事件对象、`catch` 错误在使用前应有明确类型或先完成类型收窄，并清理未使用的变量和导入。

### next.config 配置规范

- 配置的路径不要写死绝对路径，必须使用 path.resolve(__dirname, ...)、import.meta.dirname 或 process.cwd() 动态拼接。

### Hydration 问题防范

1. 严禁在 JSX 渲染逻辑中直接使用 typeof window、Date.now()、Math.random() 等动态数据。**必须使用 'use client' 并配合 useEffect + useState 确保动态内容仅在客户端挂载后渲染**；同时严禁非法 HTML 嵌套（如 <p> 嵌套 <div>）。
2. **禁止使用 head 标签**，优先使用 metadata
   1. 三方 CSS、字体等资源可在 `globals.css` 中顶部通过 `@import` 引入或使用 next/font
   2. preload, preconnect, dns-prefetch 通过 ReactDOM 的 preload、preconnect、dns-prefetch 方法引入

## UI 设计与组件规范 (UI & Styling Standards)

- 模板默认预装核心组件库 `shadcn/ui`，位于`src/components/ui/`目录下
- Next.js 项目**必须默认**采用 shadcn/ui 组件、风格和规范
