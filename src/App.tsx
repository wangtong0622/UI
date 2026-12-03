import { lazy, Suspense, useEffect, useRef, useState } from "react"
import {
  AppWindowIcon,
  BarChart3Icon,
  BoxIcon,
  LayoutGridIcon,
  LogInIcon,
  MoonIcon,
  PanelsTopLeftIcon,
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
  buttons: lazy(() => import("@/gallery/buttons").then((mod) => ({ default: mod.ButtonsSection }))),
  "button-lab": lazy(() => import("@/gallery/expansion").then((mod) => ({ default: mod.ButtonLabSection }))),
  "more-buttons": lazy(() => import("@/gallery/catalog").then((mod) => ({ default: mod.MoreButtonsSection }))),
  forms: lazy(() => import("@/gallery/wrap").then((mod) => ({ default: mod.FormsPage }))),
  "form-lab": lazy(() => import("@/gallery/expansion").then((mod) => ({ default: mod.FormLabSection }))),
  login: lazy(() => import("@/gallery/wrap").then((mod) => ({ default: mod.LoginPage }))),
  "login-lab": lazy(() => import("@/gallery/expansion").then((mod) => ({ default: mod.LoginLabSection }))),
  "login-stage": lazy(() => import("@/gallery/login-stage").then((mod) => ({ default: mod.LoginStageSection }))),
  motion: lazy(() => import("@/gallery/motion").then((mod) => ({ default: mod.MotionSection }))),
  text: lazy(() => import("@/gallery/catalog").then((mod) => ({ default: mod.TextSection }))),
  "text-lab": lazy(() => import("@/gallery/expansion").then((mod) => ({ default: mod.TextLabSection }))),
  surfaces: lazy(() => import("@/gallery/catalog").then((mod) => ({ default: mod.SurfaceSection }))),
  "effect-lab": lazy(() => import("@/gallery/expansion").then((mod) => ({ default: mod.EffectLabSection }))),
  product: lazy(() => import("@/gallery/wrap").then((mod) => ({ default: mod.ProductPage }))),
  alerts: lazy(() => import("@/gallery/wrap").then((mod) => ({ default: mod.AlertsPage }))),
  chrome: lazy(() => import("@/gallery/wrap").then((mod) => ({ default: mod.ChromePage }))),
  "data-window": lazy(() => import("@/gallery/wrap").then((mod) => ({ default: mod.TablePage }))),
  menus: lazy(() => import("@/gallery/studios").then((mod) => ({ default: mod.MenuHierarchy }))),
  files: lazy(() => import("@/gallery/actions").then((mod) => ({ default: mod.FileActionsSection }))),
  market: lazy(() => import("@/gallery/wrap").then((mod) => ({ default: mod.MarketPage }))),
  libraries: lazy(() => import("@/gallery/wrap").then((mod) => ({ default: mod.LibraryPage }))),
  colors: lazy(() => import("@/gallery/studios").then((mod) => ({ default: mod.ColorStudio }))),
  video: lazy(() => import("@/gallery/studios").then((mod) => ({ default: mod.VideoStudio }))),
  filewin: lazy(() => import("@/gallery/studios").then((mod) => ({ default: mod.FileStudio }))),
  imagewin: lazy(() => import("@/gallery/studios").then((mod) => ({ default: mod.ImageStudio }))),
  scrolls: lazy(() => import("@/gallery/scrolls").then((mod) => ({ default: mod.ScrollStudio }))),
  charts: lazy(() => import("@/gallery/dictionary").then((mod) => ({ default: mod.DictionarySection }))),
  "charts-live": lazy(() => import("@/gallery/interactive-charts").then((mod) => ({ default: mod.InteractiveChartsSection }))),
  engines: lazy(() => import("@/gallery/fresh").then((mod) => ({ default: mod.EngineChartsSection }))),
  particles: lazy(() => import("@/gallery/particles").then((mod) => ({ default: mod.ParticleLabSection }))),
  fonts: lazy(() => import("@/gallery/fonts").then((mod) => ({ default: mod.FontLabSection }))),
  "new-button": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewButtonSection }))),
  "new-form": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewFormSection }))),
  "new-text": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewTextSection }))),
  "new-card": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewCardSection }))),
  "new-overlay": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewOverlaySection }))),
  "new-nav": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewNavSection }))),
  "new-data": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewDataSection }))),
  "new-bg": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewBgSection }))),
  "new-fx": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewFxSection }))),
  "new-cursor": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewCursorSection }))),
  "new-loader": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewLoaderSection }))),
  "new-media": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewMediaSection }))),
  "new-scroll": lazy(() => import("@/gallery/harvest-pages").then((mod) => ({ default: mod.NewScrollSection }))),
} as const
type PageId = keyof typeof pages

const groups: Array<{ name: string; icon: typeof LayoutGridIcon; items: Array<[PageId, string]> }> = [
  { name: "控件", icon: LayoutGridIcon, items: [["buttons", "按钮"], ["new-button", "新按钮"], ["button-lab", "按钮手感"], ["more-buttons", "更多按钮"], ["forms", "表单"], ["new-form", "新表单"], ["form-lab", "筛选表单"]] },
  { name: "登录", icon: LogInIcon, items: [["login", "登录窗"], ["login-lab", "多种登录"], ["login-stage", "登录页"]] },
  { name: "卡片", icon: BoxIcon, items: [["product", "产品块"], ["new-card", "新卡片"], ["alerts", "告警台"], ["chrome", "界面零件"], ["menus", "菜单栏"], ["data-window", "数据表"], ["files", "导入导出"], ["market", "市面常见"], ["libraries", "更多库"]] },
  { name: "浮层导航", icon: PanelsTopLeftIcon, items: [["new-overlay", "浮层"], ["new-nav", "导航"], ["new-data", "数据"]] },
  { name: "动效", icon: SparklesIcon, items: [["motion", "动效"], ["text", "文字"], ["new-text", "新文字"], ["text-lab", "文字切换"], ["surfaces", "特效"], ["new-fx", "新特效"], ["new-cursor", "光标"], ["new-loader", "加载"], ["effect-lab", "特效切换"]] },
  { name: "窗口", icon: AppWindowIcon, items: [["colors", "颜色"], ["video", "视频窗"], ["filewin", "文件窗"], ["imagewin", "图片窗"], ["new-scroll", "滚动"]] },
  { name: "图表", icon: BarChart3Icon, items: [["charts", "图表词典"], ["charts-live", "交互图表"], ["engines", "多引擎图表"]] },
  { name: "氛围", icon: WavesIcon, items: [["particles", "粒子"], ["new-bg", "背景光效"], ["new-media", "媒体"], ["fonts", "字体"]] },
]

function readPage(): PageId {
  const id = window.location.hash.replace("#", "")
  if (id in pages) return id as PageId
  return "buttons"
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
            <button type="button" className="flex min-w-0 items-center gap-2 text-sm font-medium" onClick={() => open("buttons")}>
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
