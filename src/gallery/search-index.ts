/**
 * 全站组件索引 —— 全局搜索用。
 *
 * 三个来源：
 * 1. 登记组件（harvest-catalog，403 个）—— 按 kind 归到对应页面
 * 2. 页面源码里的 title="..."（静态分析，覆盖手写卡片）
 * 3. 页面专属数据（图标、KPI、3D 页等）
 *
 * 只在需要时构建一次，构建结果缓存在模块级变量里。
 */

import { harvest } from "@/gallery/harvest-catalog"
import { harvestKind } from "@/gallery/harvest-kinds"

export type SearchEntry = {
  /** 组件名 */
  label: string
  /** 所属页面 id */
  page: string
  /** 页面显示名 */
  pageLabel: string
  /** 来源库 */
  source?: string
}

/** kind → 页面 id 的映射 */
const KIND_TO_PAGE: Record<string, { id: string; label: string }> = {
  button: { id: "button", label: "按钮" },
  form: { id: "form", label: "表单" },
  card: { id: "card", label: "卡片" },
  text: { id: "text", label: "文字" },
  effect: { id: "effect", label: "特效" },
  overlay: { id: "overlay-nav", label: "浮层与导航" },
  nav: { id: "overlay-nav", label: "浮层与导航" },
  data: { id: "data", label: "数据展示" },
  bg: { id: "background", label: "背景光效" },
  fx: { id: "effect", label: "特效" },
  cursor: { id: "cursor", label: "光标" },
  loader: { id: "loader", label: "加载" },
  scroll: { id: "scroll", label: "滚动" },
  media: { id: "media", label: "媒体" },
}

/** Section 函数名 → 页面（一个文件可能服务多个页面，必须按函数分段） */
const SECTION_TO_PAGE: Record<string, { id: string; label: string }> = {
  ParticleLabSection: { id: "background", label: "背景光效" },
  ButtonsSection: { id: "button", label: "按钮" },
  MoreButtonsSection: { id: "button", label: "按钮" },
  ButtonLabSection: { id: "button", label: "按钮" },
  ProductSection: { id: "card", label: "卡片" },
  DictionarySection: { id: "chart", label: "图表" },
  InteractiveChartsSection: { id: "chart", label: "图表" },
  EngineChartsSection: { id: "chart", label: "图表" },
  ChromeSection: { id: "chrome", label: "界面零件" },
  MarketPiecesSection: { id: "chrome", label: "界面零件" },
  LibrariesSection: { id: "chrome", label: "界面零件" },
  DataTableSection: { id: "data", label: "数据展示" },
  AlertDeskSection: { id: "data", label: "数据展示" },
  DataWindowSection: { id: "data", label: "数据展示" },
  FileActionsSection: { id: "data", label: "数据展示" },
  SurfaceSection: { id: "effect", label: "特效" },
  EffectLabSection: { id: "effect", label: "特效" },
  MotionSection: { id: "effect", label: "特效" },
  FormsSection: { id: "form", label: "表单" },
  FormLabSection: { id: "form", label: "表单" },
  LoginSection: { id: "login", label: "登录" },
  LoginLabSection: { id: "login", label: "登录" },
  LoginStageSection: { id: "login", label: "登录" },
  FontLabSection: { id: "media", label: "媒体" },
  MenuLabSection: { id: "overlay-nav", label: "浮层与导航" },
  TextSection: { id: "text", label: "文字" },
  TextLabSection: { id: "text", label: "文字" },
}

/** 整文件映射（这些文件只服务一个页面） */
const FILE_TO_PAGE: Array<[RegExp, { id: string; label: string }]> = [
  [/login-universe\.tsx$/, { id: "login-universe", label: "登录三方向" }],
  [/design-pages\.tsx$/, { id: "design-spec", label: "设计规范" }],
  [/kpi-page\.tsx$/, { id: "kpi", label: "KPI 卡片" }],
  [/dashboard-page\.tsx$/, { id: "dashboard", label: "大屏可视化" }],
  [/data-art-page\.tsx$/, { id: "data-art", label: "数据艺术" }],
  [/chart3d-page\.tsx$/, { id: "chart-3d", label: "3D 图表" }],
  [/chaos-page\.tsx$/, { id: "chaos", label: "混沌吸引子" }],
  [/shader-page\.tsx$/, { id: "shader", label: "Shader 实验" }],
  [/three-page\.tsx$/, { id: "three", label: "3D" }],
  [/icons-page\.tsx$/, { id: "icons", label: "图标" }],
  [/gpu-canvas-page\.tsx$/, { id: "gpu-canvas", label: "GPU 画布" }],
  [/code-art-page\.tsx$/, { id: "code-art", label: "代码艺术" }],
]

let cache: SearchEntry[] | null = null

export function buildIndex(): SearchEntry[] {
  if (cache) return cache
  const out: SearchEntry[] = []
  const seen = new Set<string>()

  const push = (label: string, page: string, pageLabel: string, source?: string) => {
    const key = `${page}::${label}`
    if (seen.has(key) || !label) return
    seen.add(key)
    out.push({ label, page, pageLabel, source })
  }

  // 1. 登记组件
  for (const item of harvest) {
    const kind = harvestKind[item.id]
    const target = kind ? KIND_TO_PAGE[kind] : undefined
    if (!target) continue
    push(item.label, target.id, target.label, item.source)
  }

  // 2. 手写卡片：从源码里抓 title="..."
  // 只读「有卡片定义」的文件，排除基础设施（frame / harvest-* / card-actions），
  // 否则会把几百 KB 源码一起打进 bundle。
  const sources = import.meta.glob(
    [
      "@/gallery/pages/*.tsx",
      "@/gallery/catalog.tsx",
      "@/gallery/expansion.tsx",
      "@/gallery/variety.tsx",
      "@/gallery/actions.tsx",
      "@/gallery/dictionary.tsx",
      "@/gallery/data-table.tsx",
      "@/gallery/chart-more.tsx",
      "@/gallery/interactive-charts.tsx",
      "@/gallery/fresh.tsx",
      "@/gallery/metrics.tsx",
      "@/gallery/studios.tsx",
      "@/gallery/login-stage.tsx",
      "@/gallery/login-universe.tsx",
      "@/gallery/design-pages.tsx",
      "@/gallery/kpi-page.tsx",
      "@/gallery/dashboard-page.tsx",
      "@/gallery/data-art-page.tsx",
      "@/gallery/chart3d-page.tsx",
      "@/gallery/chaos-page.tsx",
      "@/gallery/shader-page.tsx",
      "@/gallery/three-page.tsx",
      "@/gallery/icons-page.tsx",
      "@/gallery/particles.tsx",
    ],
    { query: "?raw", import: "default", eager: true },
  ) as Record<string, string>

  for (const [file, src] of Object.entries(sources)) {
    // a. 整文件映射
    const whole = FILE_TO_PAGE.find(([re]) => re.test(file))?.[1]
    if (whole) {
      const titles = new Set<string>()
      for (const m of src.matchAll(/title="([^"]{2,40})"/g)) titles.add(m[1])
      for (const m of src.matchAll(/title:\s*"([^"]{2,40})"/g)) titles.add(m[1])
      for (const label of titles) push(label, whole.id, whole.label)
      continue
    }

    // b. 按 Section 分段：一个文件可能服务多个页面
    const marks: Array<{ name: string; at: number }> = []
    for (const m of src.matchAll(/export function ([A-Za-z]+Section)\s*\(/g)) {
      marks.push({ name: m[1], at: m.index ?? 0 })
    }
    if (marks.length === 0) continue

    for (let i = 0; i < marks.length; i++) {
      const target = SECTION_TO_PAGE[marks[i].name]
      if (!target) continue
      const from = marks[i].at
      const to = i + 1 < marks.length ? marks[i + 1].at : src.length
      const seg = src.slice(from, to)
      const titles = new Set<string>()
      for (const m of seg.matchAll(/title="([^"]{2,40})"/g)) titles.add(m[1])
      for (const m of seg.matchAll(/title:\s*"([^"]{2,40})"/g)) titles.add(m[1])
      for (const label of titles) push(label, target.id, target.label)
    }
  }

  cache = out
  return out
}

/** 模糊匹配：连续子串 + 分词命中 */
export function searchEntries(entries: SearchEntry[], query: string, limit = 40): SearchEntry[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const scored: Array<{ e: SearchEntry; score: number }> = []
  for (const e of entries) {
    const label = e.label.toLowerCase()
    let score = 0
    if (label === q) score = 100
    else if (label.startsWith(q)) score = 80
    else if (label.includes(q)) score = 60
    else if (e.pageLabel.includes(q)) score = 40
    else if (label.split(/[\s·/-]+/).some((w) => w.startsWith(q))) score = 30
    if (score > 0) scored.push({ e, score })
  }
  scored.sort((a, b) => b.score - a.score || a.e.label.length - b.e.label.length)
  return scored.slice(0, limit).map((s) => s.e)
}
