# 组件陈列 · UI 组件库

一个中文 UI 组件画廊，用 Vite + React 19 + Tailwind CSS 4 + shadcn 构建。

## 内容

**402 个组件**，分 15 个页面：

- 控件：按钮、表单、卡片、浮层与导航
- 数据：数据展示、图表、界面零件
- 登录
- 动效：文字、特效、光标、加载、滚动
- 外观：背景光效、媒体

**设计知识**，6 个页面 89 张卡片：

- 配色方案：现成配色套件、中性色阶、强调色库、情绪配色
- 选型指南：行业栈、行业反模式、通用误区
- 动效规范：按性格的按压配方、时长五档、缓动 token、微交互
- 设计规范：字号、圆角、token 分层、按钮契约、登录几何、slop 信号
- 品牌参考：真实品牌的设计系统
- 品牌指南：Logo 变体、色彩四通道、对比度矩阵、Itten 七对比

**计算美学**，3 个页面 24 张卡片：

- GPU 画布：WebGPU 无限画布、Agent 视图
- 代码艺术：140 字符美学、1-bit 抖动
- 实验美学：仪器美学、终端美学、粗野主义、生成式 UI

## 每张卡片

- 浅色底 / 深色底切换
- 复制用法
- 复制源码
- 全屏

## 快速开始

```bash
pnpm install
pnpm dev
```

打开 `http://127.0.0.1:5199`。

## 构建

```bash
pnpm build
```

## 组件登记

组件通过文件头的 front-matter 登记：

```tsx
/**
 * @gallery button
 * @label 按钮名
 * @source 来源
 */
```

`pnpm gallery:sync` 扫描 `src/components` 生成目录，`pnpm gallery:check` 校验登记完整性。校验已接入 `pnpm build` 和 git pre-commit hook。

## 技术栈

| | |
|---|---|
| 构建 | Vite 8 |
| 框架 | React 19 |
| 样式 | Tailwind CSS 4 |
| 组件 | shadcn/ui + Base UI |
| 动画 | Motion |
| 图表 | Nivo / Unovis / Chart.js / AntV G2 / Observable Plot |

## 目录

```
src/
  components/         402 个组件
    harvest/          Motiq 等第三方接入
    motiq/
    ui/               shadcn 基础组件
  gallery/
    pages/            15 个组件页
    design-pages.tsx  9 个设计知识页
    design-knowledge.ts  结构化调研数据
    frame.tsx         卡片基座
    card-actions.tsx  操作栏
scripts/
  gallery-sync.mjs    登记校验
```
