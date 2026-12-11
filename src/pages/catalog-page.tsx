import { useMemo, useState, useEffect, useRef } from "react"
import { SearchIcon, ArrowUpRightIcon } from "lucide-react"
import { harvest } from "@/gallery/harvest-catalog"
import { harvestKind } from "@/gallery/harvest-kinds"
import { Button } from "@/components/ui/button"

/**
 * 组件总目录。
 *
 * 734 个组件散在 33 个页面里，想看全貌只能靠搜索——
 * 但搜索的前提是你知道要找什么。这一页是"不知道叫什么也能翻"的入口。
 *
 * 数据直接来自 harvest-catalog / harvest-kinds 两个注册表，
 * 所以新登记组件会自动出现在这里，不用维护第二份清单。
 */

const KIND_TO_PAGE: Record<string, string> = {
  button: "button",
  form: "form",
  card: "card",
  text: "text",
  effect: "effect",
  overlay: "overlay-nav",
  nav: "overlay-nav",
  data: "data",
  bg: "background",
  fx: "effect",
  cursor: "cursor",
  loader: "loader",
  scroll: "scroll",
  media: "media",
}

const KIND_LABEL: Record<string, string> = {
  button: "按钮",
  form: "表单",
  card: "卡片",
  text: "文字",
  effect: "特效",
  overlay: "浮层",
  nav: "导航",
  data: "数据",
  bg: "背景",
  fx: "视觉特效",
  cursor: "光标",
  loader: "加载",
  scroll: "滚动",
  media: "媒体",
}

type Entry = {
  id: string
  label: string
  source: string
  kind: string
  page: string
}

export function CatalogPage() {
  const [q, setQ] = useState("")
  const [kind, setKind] = useState<string>("全部")
  const [visible, setVisible] = useState(120)
  const listRef = useRef<HTMLDivElement>(null)

  // 把注册表拼成扁平清单
  const all = useMemo<Entry[]>(() => {
    return harvest.map((h) => {
      const k = harvestKind[h.id] ?? ""
      return {
        id: h.id,
        label: h.label,
        source: h.source,
        kind: k,
        page: KIND_TO_PAGE[k] ?? "",
      }
    })
  }, [])

  const kinds = useMemo(() => {
    const counts = new Map<string, number>()
    for (const e of all) {
      if (!e.kind) continue
      counts.set(e.kind, (counts.get(e.kind) ?? 0) + 1)
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [all])

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return all.filter((e) => {
      if (kind !== "全部" && e.kind !== kind) return false
      if (!needle) return true
      return (
        e.label.toLowerCase().includes(needle) ||
        e.id.toLowerCase().includes(needle) ||
        e.source.toLowerCase().includes(needle)
      )
    })
  }, [all, q, kind])

  // 切筛选条件时回到顶部并重置分页
  useEffect(() => {
    setVisible(120)
    listRef.current?.scrollTo?.({ top: 0 })
  }, [q, kind])

  /** 跳到对应页面，带上深链让 GalleryPage 自动定位 */
  const jump = (e: Entry) => {
    if (!e.page) return
    window.location.hash = `#${e.page}/${encodeURIComponent(e.label)}`
  }

  return (
    <div data-section="catalog">
      <p className="text-xs tracking-wide text-muted-foreground">数据</p>
      <h2 className="mt-1 text-2xl font-medium tracking-tight">组件总目录</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
        {all.length} 个登记组件按用途分类。点任意一项跳到它所在的页面并自动定位。
        想快速找东西用侧边栏搜索更直接；这一页适合从头翻一遍。
      </p>

      {/* 筛选条 */}
      <div className="mt-5 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex h-9 min-w-52 flex-1 items-center gap-2 rounded-lg border bg-background px-2.5 text-sm">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="按名称、来源或 id 过滤"
              aria-label="过滤组件"
              className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
            />
          </label>
          <p className="text-xs text-muted-foreground">
            {filtered.length} / {all.length}
          </p>
        </div>

        <div className="flex flex-wrap gap-1">
          <Button
            size="sm"
            className="h-7 px-2 text-xs"
            variant={kind === "全部" ? "default" : "outline"}
            onClick={() => setKind("全部")}
          >
            全部 {all.length}
          </Button>
          {kinds.map(([k, n]) => (
            <Button
              key={k}
              size="sm"
              className="h-7 px-2 text-xs"
              variant={kind === k ? "default" : "outline"}
              onClick={() => setKind(k)}
            >
              {KIND_LABEL[k] ?? k} {n}
            </Button>
          ))}
        </div>
      </div>

      {/* 清单 */}
      <div ref={listRef} className="mt-5">
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, visible).map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => jump(e)}
              disabled={!e.page}
              className="group flex items-center gap-2 rounded-lg border bg-card px-2.5 py-1.5 text-left transition-colors hover:border-border hover:bg-accent/50 disabled:opacity-50"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs">{e.label}</span>
                <span className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                  <span className="shrink-0 rounded bg-muted px-1">{KIND_LABEL[e.kind] ?? e.kind ?? "未分类"}</span>
                  <span className="min-w-0 truncate">{e.source}</span>
                </span>
              </span>
              {e.page && (
                <ArrowUpRightIcon className="size-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              )}
            </button>
          ))}
        </div>

        {visible < filtered.length && (
          <Button variant="outline" className="mx-auto mt-4" onClick={() => setVisible((v) => v + 150)}>
            再看 {Math.min(150, filtered.length - visible)} 个（还剩 {filtered.length - visible} 个）
          </Button>
        )}

        {!filtered.length && (
          <p className="py-12 text-center text-sm text-muted-foreground">没有匹配的组件</p>
        )}
      </div>
    </div>
  )
}
