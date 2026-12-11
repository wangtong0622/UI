/**
 * @gallery form
 * @label 穿梭框
 * @source shadcn
 */

/**
 * 穿梭框：左侧待选 → 中间按钮 → 右侧已选。
 *
 * 交互细节：
 * - 两侧都能勾选，勾选状态互不影响
 * - 支持全选当前列表
 * - 双击某一项直接移过去（不用先勾选）
 * - 搜索左侧/右侧各自独立
 */

import * as React from "react"
import { ChevronRightIcon, ChevronLeftIcon, SearchIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type TransferItem = { key: string; label: string; disabled?: boolean }

export interface TransferProps {
  dataSource: TransferItem[]
  /** 已选（右侧）的 key 列表 */
  targetKeys?: string[]
  onChange?: (targetKeys: string[], direction: "left" | "right") => void
  /** 左/右标题 */
  titles?: [string, string]
  /** 是否可搜索 */
  searchable?: boolean
  height?: number
  className?: string
}

export function Transfer({
  dataSource,
  targetKeys = [],
  onChange,
  titles = ["待选", "已选"],
  searchable = true,
  height = 220,
  className,
}: TransferProps) {
  const [sourceSel, setSourceSel] = React.useState<Set<string>>(new Set())
  const [targetSel, setTargetSel] = React.useState<Set<string>>(new Set())
  const [qLeft, setQLeft] = React.useState("")
  const [qRight, setQRight] = React.useState("")

  const byKey = React.useMemo(() => new Map(dataSource.map((d) => [d.key, d])), [dataSource])
  const left = dataSource.filter((d) => !targetKeys.includes(d.key))
  const right = targetKeys.map((k) => byKey.get(k)).filter((x): x is TransferItem => !!x)

  const filteredLeft = qLeft.trim() ? left.filter((d) => d.label.includes(qLeft.trim())) : left
  const filteredRight = qRight.trim() ? right.filter((d) => d.label.includes(qRight.trim())) : right

  const move = (dir: "left" | "right") => {
    const sel = dir === "right" ? sourceSel : targetSel
    if (!sel.size) return
    const next =
      dir === "right"
        ? [...targetKeys, ...Array.from(sel)]
        : targetKeys.filter((k) => !sel.has(k))
    onChange?.(next, dir)
    if (dir === "right") setSourceSel(new Set())
    else setTargetSel(new Set())
  }

  /** 双击直接移过去，比勾选再点按钮快 */
  const moveOne = (key: string, dir: "left" | "right") => {
    const next = dir === "right" ? [...targetKeys, key] : targetKeys.filter((k) => k !== key)
    onChange?.(next, dir)
  }

  const Box = ({
    title,
    items,
    sel,
    setSel,
    q,
    setQ,
    side,
  }: {
    title: string
    items: TransferItem[]
    sel: Set<string>
    setSel: (s: Set<string>) => void
    q: string
    setQ: (s: string) => void
    side: "left" | "right"
  }) => {
    const allOn = items.length > 0 && items.every((i) => sel.has(i.key))
    return (
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border">
        <div className="flex items-center gap-2 border-b bg-muted/30 px-2 py-1.5">
          <span className="min-w-0 flex-1 truncate text-xs font-medium">{title}</span>
          <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
            {sel.size ? `${sel.size} / ${items.length}` : items.length}
          </span>
        </div>

        {searchable && (
          <div className="flex items-center gap-1.5 border-b px-2 py-1">
            <SearchIcon className="size-3 shrink-0 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索"
              className="w-full bg-transparent text-[11px] outline-none placeholder:text-muted-foreground"
            />
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-1" style={{ maxHeight: height }}>
          {/* 全选行 */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => {
                if (allOn) {
                  const next = new Set(sel)
                  items.forEach((i) => next.delete(i.key))
                  setSel(next)
                } else setSel(new Set([...sel, ...items.map((i) => i.key)]))
              }}
              className="mb-0.5 flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[10px] text-muted-foreground hover:bg-accent/60"
            >
              <span
                className={cn(
                  "flex size-3 items-center justify-center rounded border",
                  allOn ? "border-primary bg-primary text-primary-foreground" : "border-border"
                )}
              >
                {allOn && <span className="size-1.5 rounded-[1px] bg-current" />}
              </span>
              全选
            </button>
          )}

          {items.map((it) => {
            const on = sel.has(it.key)
            return (
              <div
                key={it.key}
                onClick={() => {
                  if (it.disabled) return
                  const next = new Set(sel)
                  if (on) next.delete(it.key)
                  else next.add(it.key)
                  setSel(next)
                }}
                onDoubleClick={() => {
                  if (it.disabled) return
                  moveOne(it.key, side === "left" ? "right" : "left")
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs transition-colors",
                  it.disabled ? "cursor-not-allowed opacity-40" : "hover:bg-accent/50",
                  on && "bg-accent/50"
                )}
                title={it.disabled ? "不可选" : "双击直接移动"}
              >
                <span
                  className={cn(
                    "flex size-3 shrink-0 items-center justify-center rounded border transition-colors",
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border"
                  )}
                >
                  {on && <span className="size-1.5 rounded-[1px] bg-current" />}
                </span>
                <span className="min-w-0 flex-1 truncate">{it.label}</span>
              </div>
            )
          })}

          {!items.length && (
            <p className="py-6 text-center text-[11px] text-muted-foreground">暂无数据</p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={cn("flex w-full items-stretch gap-2", className)}>
      <Box title={titles[0]} items={filteredLeft} sel={sourceSel} setSel={setSourceSel} q={qLeft} setQ={setQLeft} side="left" />

      {/* 中间按钮 */}
      <div className="flex shrink-0 flex-col justify-center gap-1.5">
        <button
          type="button"
          onClick={() => move("right")}
          disabled={!sourceSel.size}
          aria-label="移入右侧"
          className={cn(
            "rounded-md border p-1 transition-colors",
            sourceSel.size ? "hover:bg-accent" : "cursor-not-allowed opacity-40"
          )}
        >
          <ChevronRightIcon className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={() => move("left")}
          disabled={!targetSel.size}
          aria-label="移回左侧"
          className={cn(
            "rounded-md border p-1 transition-colors",
            targetSel.size ? "hover:bg-accent" : "cursor-not-allowed opacity-40"
          )}
        >
          <ChevronLeftIcon className="size-3.5" />
        </button>
      </div>

      <Box title={titles[1]} items={filteredRight} sel={targetSel} setSel={setTargetSel} q={qRight} setQ={setQRight} side="right" />
    </div>
  )
}

export default Transfer
