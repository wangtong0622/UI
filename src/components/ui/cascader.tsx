/**
 * @gallery form
 * @label 级联选择
 * @source shadcn
 */

/**
 * 级联选择器：省市/分类这种多级联动。
 *
 * 关键交互：每一级选完才展开下一级，往回改上一级要清空后面的。
 * 路径用 label 拼，最后显示 "浙江 / 杭州 / 西湖区"。
 */

import * as React from "react"
import { ChevronRightIcon, ChevronDownIcon, CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type CascaderOption = {
  value: string
  label: string
  children?: CascaderOption[]
}

export interface CascaderProps {
  options: CascaderOption[]
  /** 当前选中的路径（各级 value） */
  value?: string[]
  onChange?: (path: string[], labels: string[]) => void
  placeholder?: string
  className?: string
  disabled?: boolean
}

/** 从 value 路径找回各级选项和 label */
function resolvePath(options: CascaderOption[], values: string[]) {
  const nodes: CascaderOption[] = []
  let level = options
  for (const v of values) {
    const hit = level.find((o) => o.value === v)
    if (!hit) break
    nodes.push(hit)
    level = hit.children ?? []
  }
  return nodes
}

export function Cascader({
  options,
  value = [],
  onChange,
  placeholder = "请选择",
  className,
  disabled = false,
}: CascaderProps) {
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState<string[]>(value)
  const rootRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
        setActive(value)
      }
    }
    window.addEventListener("mousedown", onDown)
    return () => window.removeEventListener("mousedown", onDown)
  }, [open, value])

  const nodes = resolvePath(options, active)
  const labels = nodes.map((n) => n.label)

  // 每一级要展示的列表：第一级是根，之后是上一层选中项的 children
  const levels: CascaderOption[][] = [options]
  for (const n of nodes) {
    if (n.children?.length) levels.push(n.children)
  }

  const pick = (levelIdx: number, opt: CascaderOption) => {
    // 选某一级时，把这一级之后的都清掉
    const next = [...active.slice(0, levelIdx), opt.value]
    setActive(next)
    // 没有子级就是末级 → 提交
    if (!opt.children?.length) {
      onChange?.(next, [...labels.slice(0, levelIdx), opt.label])
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className={cn("relative inline-block w-full max-w-xs", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (disabled) return
          setActive(value)
          setOpen((v) => !v)
        }}
        className={cn(
          "flex w-full items-center gap-2 rounded-lg border bg-background px-3 py-2 text-left text-xs transition-colors",
          disabled ? "cursor-not-allowed opacity-50" : "hover:bg-accent/40",
          !labels.length && "text-muted-foreground"
        )}
      >
        <span className="min-w-0 flex-1 truncate">
          {labels.length ? labels.join(" / ") : placeholder}
        </span>
        <ChevronDownIcon className="size-3.5 shrink-0 opacity-50" />
      </button>

      {open && (
        <div
          className="absolute left-0 top-full z-50 mt-1.5 flex max-h-64 overflow-hidden rounded-xl border bg-popover shadow-lg"
          style={{ animation: "ctx-in 120ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          {levels.map((level, li) => (
            <div
              key={li}
              className={cn("min-w-32 overflow-y-auto p-1", li > 0 && "border-l")}
            >
              {level.map((opt) => {
                const chosen = active[li] === opt.value
                const isLeaf = !opt.children?.length
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => pick(li, opt)}
                    className={cn(
                      "flex w-full items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1.5 text-left text-xs transition-colors",
                      chosen ? "bg-accent font-medium text-accent-foreground" : "hover:bg-accent/60"
                    )}
                  >
                    <span className="min-w-0 flex-1 truncate">{opt.label}</span>
                    {isLeaf && chosen && <CheckIcon className="size-3 shrink-0" />}
                    {!isLeaf && <ChevronRightIcon className="size-3 shrink-0 opacity-40" />}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Cascader
