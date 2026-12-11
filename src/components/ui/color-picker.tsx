/**
 * @gallery form
 * @label 颜色选择
 * @source shadcn
 */

/**
 * 颜色选择器：色板 + 色相环 + HEX 输入。
 *
 * 用原生 <input type="color"> 当吸管——它不是所有场景都好用，
 * 但"调出任意颜色"这件事浏览器已经做得很好了，没必要自己实现。
 */

import * as React from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const PRESETS = [
  "#ef4444", "#f97316", "#f59e0b", "#eab308", "#84cc16", "#22c55e",
  "#10b981", "#14b8a6", "#06b6d4", "#0ea5e9", "#3b82f6", "#6366f1",
  "#8b5cf6", "#a855f7", "#d946ef", "#ec4899", "#f43f5e", "#64748b",
]

export interface ColorPickerProps {
  value?: string
  onChange?: (hex: string) => void
  className?: string
  /** 色板列数 */
  columns?: number
  /** 是否显示 HEX 输入 */
  allowCustom?: boolean
}

export function ColorPicker({
  value = "#3b82f6",
  onChange,
  className,
  columns = 6,
  allowCustom = true,
}: ColorPickerProps) {
  const [color, setColor] = React.useState(value)
  const [draft, setDraft] = React.useState(value)

  React.useEffect(() => {
    setColor(value)
    setDraft(value)
  }, [value])

  const emit = (hex: string) => {
    setColor(hex)
    setDraft(hex)
    onChange?.(hex)
  }

  /** 输错也要能编辑（允许中间态 #abc） */
  const commitDraft = (raw: string) => {
    let h = raw.trim()
    if (!h.startsWith("#")) h = `#${h}`
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(h)) {
      // 三位缩写补成六位
      if (h.length === 4) h = `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`
      emit(h)
    }
  }

  const isLight = (() => {
    const hex = color.replace("#", "")
    if (hex.length < 6) return true
    const r = parseInt(hex.slice(0, 2), 16)
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    return 0.299 * r + 0.587 * g + 0.114 * b > 160
  })()

  return (
    <div className={cn("w-full max-w-xs rounded-xl border bg-card p-3", className)}>
      {/* 当前颜色 */}
      <div className="flex items-center gap-2">
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-lg border"
          style={{ background: color }}
        >
          {isLight && <CheckIcon className="size-4 text-slate-900/60" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] text-muted-foreground">当前颜色</p>
          {allowCustom ? (
            <input
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value)
                commitDraft(e.target.value)
              }}
              onBlur={() => setDraft(color)}
              className="w-full bg-transparent font-mono text-xs uppercase outline-none"
            />
          ) : (
            <p className="font-mono text-xs uppercase">{color}</p>
          )}
        </div>
        {allowCustom && (
          <label className="shrink-0 cursor-pointer rounded-lg border px-2 py-1 text-[10px] text-muted-foreground transition-colors hover:bg-accent">
            吸管
            <input
              type="color"
              value={color}
              onChange={(e) => emit(e.target.value)}
              className="absolute size-0 opacity-0"
            />
          </label>
        )}
      </div>

      {/* 色板 */}
      <div className="mt-3 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {PRESETS.map((c) => {
          const active = color.toLowerCase() === c
          return (
            <button
              key={c}
              type="button"
              onClick={() => emit(c)}
              title={c}
              className={cn(
                "aspect-square rounded-md border transition-transform hover:scale-110",
                active && "ring-2 ring-ring ring-offset-1 ring-offset-card"
              )}
              style={{ background: c }}
            />
          )
        })}
      </div>
    </div>
  )
}

export default ColorPicker
