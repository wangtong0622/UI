import { lazy, Suspense, useEffect, useRef, useState } from "react"
import {
  BarChart3Icon,
  LayoutGridIcon,
  LogInIcon,
  MoonIcon,
  SearchIcon,
  SparklesIcon,
  SunIcon,
  WavesIcon,
} from "lucide-react"
import { useTheme } from "@/lib/theme"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Guard } from "@/gallery/frame"

const pages = {
  button: lazy(() => import("@/gallery/pages/button").then((mod) => ({ default: mod.ButtonPage }))),
  form: lazy(() => import("@/gallery/pages/form").then((mod) => ({ default: mod.FormPage }))),
  card: lazy(() => import("@/gallery/pages/card").then((mod) => ({ default: mod.CardPage }))),
  chrome: lazy(() => import("@/gallery/pages/chrome").then((mod) => ({ default: mod.ChromePage }))),
  "overlay-nav": lazy(() => import("@/gallery/pages/overlay-nav").then((mod) => ({ default: mod.OverlayNavPage }))),
  data: lazy(() => import("@/gallery/pages/data").then((mod) => ({ default: mod.DataPage }))),
  chart: lazy(() => import("@/gallery/pages/chart").then((mod) => ({ default: mod.ChartPage }))),
  login: lazy(() => import("@/gallery/pages/login").then((mod) => ({ default: mod.LoginPage }))),
  text: lazy(() => import("@/gallery/pages/text").then((mod) => ({ default: mod.TextPage }))),
  effect: lazy(() => import("@/gallery/pages/effect").then((mod) => ({ default: mod.EffectPage }))),
  cursor: lazy(() => import("@/gallery/pages/cursor").then((mod) => ({ default: mod.CursorPage }))),
  loader: lazy(() => import("@/gallery/pages/loader").then((mod) => ({ default: mod.LoaderPage }))),
  scroll: lazy(() => import("@/gallery/pages/scroll").then((mod) => ({ default: mod.ScrollPage }))),
  background: lazy(() => import("@/gallery/pages/background").then((mod) => ({ default: mod.BackgroundPage }))),
  media: lazy(() => import("@/gallery/pages/media").then((mod) => ({ default: mod.MediaPage }))),
  "color-scheme": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.ColorSchemePage }))),
  "selection-guide": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.SelectionGuidePage }))),
  "motion-spec": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.MotionSpecPage }))),
  "design-spec": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.DesignSpecPage }))),
  "brand-ref": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.BrandRefPage }))),
  "brand-guide": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.BrandGuidePage }))),
  "gpu-canvas": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.GpuCanvasPage }))),
  "code-art": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.CodeArtPage }))),
  "experimental": lazy(() => import("@/gallery/design-pages").then((mod) => ({ default: mod.ExperimentalPage }))),
  icons: lazy(() => import("@/gallery/icons-page").then((mod) => ({ default: mod.IconPage }))),
  three: lazy(() => import("@/gallery/three-page").then((mod) => ({ default: mod.ThreePage }))),
  dashboard: lazy(() => import("@/gallery/dashboard-page").then((mod) => ({ default: mod.DashboardPage }))),
  shader: lazy(() => import("@/gallery/shader-page").then((mod) => ({ default: mod.ShaderPage }))),
  "login-universe": lazy(() => import("@/gallery/login-universe").then((mod) => ({ default: mod.LoginUniversePage }))),
  chaos: lazy(() => import("@/gallery/chaos-page").then((mod) => ({ default: mod.ChaosPage }))),
  "data-art": lazy(() => import("@/gallery/data-art-page").then((mod) => ({ default: mod.DataArtPage }))),
  kpi: lazy(() => import("@/gallery/kpi-page").then((mod) => ({ default: mod.KpiPage }))),
  "chart-3d": lazy(() => import("@/gallery/chart3d-page").then((mod) => ({ default: mod.Chart3DPage }))),
} as const
type PageId = keyof typeof pages

const groups: Array<{ name: string; icon: typeof LayoutGridIcon; items: Array<[PageId, string]> }> = [
  { name: "控件", icon: LayoutGridIcon, items: [["button", "按钮"], ["form", "表单"], ["card", "卡片"], ["overlay-nav", "浮层与导航"]] },
  { name: "数据", icon: BarChart3Icon, items: [["data", "数据展示"], ["chart", "图表"], ["dashboard", "大屏可视化"], ["kpi", "KPI 卡片"], ["data-art", "数据艺术"], ["chrome", "界面零件"]] },
  { name: "登录", icon: LogInIcon, items: [["login", "登录"], ["login-universe", "登录三方向"]] },
  { name: "动效", icon: SparklesIcon, items: [["text", "文字"], ["effect", "特效"], ["cursor", "光标"], ["loader", "加载"], ["scroll", "滚动"]] },
  { name: "外观", icon: WavesIcon, items: [["background", "背景光效"], ["media", "媒体"], ["three", "3D"], ["chaos", "混沌吸引子"], ["chart-3d", "3D 图表"], ["shader", "Shader 实验"], ["icons", "图标"]] },
  { name: "设计", icon: SparklesIcon, items: [["color-scheme", "配色方案"], ["selection-guide", "选型指南"], ["motion-spec", "动效规范"], ["design-spec", "设计规范"], ["brand-ref", "品牌参考"], ["brand-guide", "品牌指南"]] },
  { name: "计算美学", icon: SparklesIcon, items: [["gpu-canvas", "GPU 画布"], ["code-art", "代码艺术"], ["experimental", "实验美学"]] },
]

function readPage(): PageId {
  const id = window.location.hash.replace("#", "")
  if (id in pages) return id as PageId
  return "button"
}

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  return (
    <Button variant="outline" size="icon-sm" aria-label={dark ? "切换浅色" : "切换深色"} onClick={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <SunIcon /> : <MoonIcon />}
    </Button>
  )
}

export default function App() {
  const [page, setPage] = useState<PageId>(readPage)
  const [query, setQuery] = useState("")
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const sync = () => setPage(readPage())
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  // 按 / 直接跳到搜索框
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable
      if (event.key === "/" && !typing) {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === "Escape" && document.activeElement === searchRef.current) {
        searchRef.current?.blur()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const open = (id: PageId) => {
    if (window.location.hash !== `#${id}`) window.location.hash = id
    setPage(id)
  }

  const current = groups.flatMap((group) => group.items).find(([id]) => id === page)
  const currentGroup = groups.find((group) => group.items.some(([id]) => id === page))
  const Page = pages[page]
  const needle = query.trim()
  const visibleGroups = groups
    .map((group) => ({
      ...group,
      items: group.items.filter(([, label]) => !needle || label.includes(needle) || group.name.includes(needle)),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <TooltipProvider>
      <div className="flex h-dvh min-h-0 overflow-hidden bg-background text-foreground">
        <aside className="flex h-dvh w-60 shrink-0 flex-col overflow-hidden border-r bg-muted/40">
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b px-4">
            <button type="button" className="flex min-w-0 items-center gap-2 text-sm font-medium" onClick={() => open("button")}>
              <span className="grid size-6 shrink-0 place-items-center rounded-md bg-foreground text-[11px] text-background">陈</span>
              <span className="truncate">组件陈列</span>
            </button>
            <ThemeButton />
          </div>
          <div className="px-3 pt-3">
            <label className="flex h-9 items-center gap-2 rounded-lg border bg-background px-2.5 text-sm shadow-sm focus-within:ring-1 focus-within:ring-ring">
              <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
              <input
                ref={searchRef}
                value={query}
                placeholder="搜索页面"
                aria-label="搜索页面"
                className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
                onChange={(event) => setQuery(event.target.value)}
              />
              <kbd className="hidden shrink-0 rounded border px-1 text-[10px] text-muted-foreground sm:block">/</kbd>
            </label>
          </div>
          <ScrollArea className="mt-3 min-h-0 flex-1">
            <nav className="px-3 pb-6">
              {visibleGroups.map((group) => {
                const Icon = group.icon
                return (
                  <div key={group.name} className="mb-4 last:mb-0">
                    <p className="mb-1 flex items-center gap-1.5 px-2 text-[11px] font-medium tracking-wide text-muted-foreground">
                      <Icon className="size-3.5" />
                      {group.name}
                    </p>
                    <div className="grid gap-0.5">
                      {group.items.map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => open(id)}
                          className={`rounded-md px-2 py-1.5 text-left text-sm transition-colors ${
                            page === id
                              ? "bg-background font-medium text-foreground shadow-sm ring-1 ring-border"
                              : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
              {visibleGroups.length === 0 && (
                <p className="px-2 text-sm text-muted-foreground">没有「{needle}」</p>
              )}
            </nav>
          </ScrollArea>
        </aside>
        <ScrollArea className="min-h-0 min-w-0 flex-1">
          <main id="top">
            <div className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b bg-background/90 px-6 backdrop-blur lg:px-8">
              <div className="flex min-w-0 items-baseline gap-2">
                <p className="truncate text-sm font-medium">{current?.[1] ?? "组件"}</p>
                {currentGroup && (
                  <p className="hidden shrink-0 text-xs text-muted-foreground sm:block">
                    {currentGroup.name}
                  </p>
                )}
              </div>
              <a href="#top" className="shrink-0 text-xs text-muted-foreground transition-colors hover:text-foreground">
                回到顶部
              </a>
            </div>
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-6 lg:px-8">
              <Suspense fallback={<p className="text-sm text-muted-foreground">这一页正在载入</p>}>
                <Guard>
                  <Page />
                </Guard>
              </Suspense>
            </div>
          </main>
        </ScrollArea>
      </div>
      <Toaster />
    </TooltipProvider>
  )
}
