/**
 * @gallery form
 * @label 多选下拉
 * @source shadcn
 */

/**
 * 多选下拉：勾选式列表 + 已选标签 + 全选。
 *
 * 和标签输入的区别：选项是预定义的（可选），
 * 标签输入是自己填的（可造）。
 */

import * as React from "react"
import { ChevronDownIcon, CheckIcon, SearchIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type MultiOption = { value: string; label: string; group?: string }

export interface MultiSelectProps {
  options: MultiOption[]
  value?: string[]
  onChange?: (values: string[]) => void
  placeholder?: string
  /** 是否显示搜索 */
  searchable?: boolean
  /** 最大可选数 */
  max?: number
  className?: string
}

export function MultiSelect({
  options,
  value = [],
  onChange,
  placeholder = "请选择",
  searchable = true,
  max = Infinity,
  className,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<string[]>(value)
  const [q, setQ] = React.useState("")
  const rootRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    setSelected(value)
  }, [value])

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("mousedown", onDown)
    return () => window.removeEventListener("mousedown", onDown)
  }, [open])

  const emit = (next: string[]) => {
    setSelected(next)
    onChange?.(next)
  }

  const toggle = (v: string) => {
    if (selected.includes(v)) emit(selected.filter((x) => x !== v))
    else if (selected.length < max) emit([...selected, v])
  }

  const filtered = q.trim()
    ? options.filter((o) => o.label.toLowerCase().includes(q.trim().toLowerCase()))
    : options

  // 按 group 分组（没有 group 的归到一组）
  const groups = React.useMemo(() => {
    const m = new Map<string, MultiOption[]>()
    for (const o of filtered) {
      const g = o.group ?? ""
      if (!m.has(g)) m.set(g, [])
      m.get(g)?.push(o)
    }
    return [...m.entries()]
  }, [filtered])

  const labelOf = (v: string) => options.find((o) => o.value === v)?.label ?? v

  return (
    <div ref={rootRef} className={cn("relative inline-block w-full max-w-xs", className)}>
      {/* 触发区：已选显示成标签 */}
      <div
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex min-h-9 w-full cursor-pointer items-center gap-1.5 rounded-lg border bg-background px-2 py-1.5 text-xs transition-colors hover:bg-accent/40",
          !selected.length && "text-muted-foreground"
        )}
      >
        {selected.length === 0 && <span className="flex-1 truncate">{placeholder}</span>}
        {selected.length > 0 && selected.length <= 2 && (
          <div className="flex min-w-0 flex-1 flex-wrap gap-1">
            {selected.map((v) => (
              <span key={v} className="inline-flex max-w-full items-center gap-1 rounded bg-muted px-1 py-0.5">
                <span className="min-w-0 truncate">{labelOf(v)}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggle(v)
                  }}
                  className="shrink-0 text-muted-foreground hover:text-foreground"
                  aria-label={`移除 ${labelOf(v)}`}
                >
                  <XIcon className="size-2.5" />
                </button>
              </span>
            ))}
          </div>
        )}
        {selected.length > 2 && <span className="flex-1 truncate text-foreground">已选 {selected.length} 项</span>}
        <ChevronDownIcon className="size-3.5 shrink-0 opacity-50" />
      </div>

      {open && (
        <div
          className="absolute left-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded-xl border bg-popover shadow-lg"
          style={{ animation: "ctx-in 120ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          {searchable && (
            <div className="flex items-center gap-1.5 border-b px-2 py-1.5">
              <SearchIcon className="size-3 shrink-0 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="搜索选项"
                className="w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
                autoFocus
              />
            </div>
          )}

          <div className="max-h-56 overflow-y-auto p-1">
            {/* 全选 */}
            {filtered.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const all = filtered.map((o) => o.value)
                  const hasAll = all.every((v) => selected.includes(v))
                  emit(hasAll ? selected.filter((v) => !all.includes(v)) : [...new Set([...selected, ...all])].slice(0, max))
                }}
                className="mb-0.5 flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-xs text-muted-foreground hover:bg-accent/60"
              >
                <span className="flex size-3.5 items-center justify-center rounded border border-border">
                  {filtered.every((o) => selected.includes(o.value)) && <CheckIcon className="size-2.5" />}
                </span>
                <span className="flex-1">全选</span>
                <span className="shrink-0 text-[10px]">{filtered.length} 项</span>
              </button>
            )}

            {groups.map(([g, opts]) => (
              <div key={g}>
                {g && <p className="px-2 py-1 text-[10px] uppercase tracking-wide text-muted-foreground">{g}</p>}
                {opts.map((o) => {
                  const on = selected.includes(o.value)
                  const blocked = !on && selected.length >= max
                  return (
                    <button
                      key={o.value}
                      type="button"
                      disabled={blocked}
                      onClick={() => toggle(o.value)}
                      className={cn(
                        "flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-xs transition-colors",
                        blocked ? "cursor-not-allowed opacity-40" : "hover:bg-accent/60"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-3.5 shrink-0 items-center justify-center rounded border transition-colors",
                          on ? "border-primary bg-primary text-primary-foreground" : "border-border"
                        )}
                      >
                        {on && <CheckIcon className="size-2.5" />}
                      </span>
                      <span className="min-w-0 flex-1 truncate">{o.label}</span>
                    </button>
                  )
                })}
              </div>
            ))}

            {!filtered.length && <p className="py-4 text-center text-xs text-muted-foreground">没有匹配项</p>}
          </div>

          <div className="flex items-center justify-between border-t px-2 py-1.5 text-[10px] text-muted-foreground">
            <span>
              已选 {selected.length}
              {max !== Infinity && ` / ${max}`}
            </span>
            <button type="button" onClick={() => emit([])} className="hover:text-foreground">
              清空
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MultiSelect
