/**
 * @gallery form
 * @label 树选择
 * @source shadcn
 */

/**
 * 树形选择：部门/组织架构这种有层级但不需要逐级展开的场景。
 *
 * 和级联选择的区别：这里整个树一次显示完，能搜索、能多选，
 * 父节点可以勾选来"选中全部子节点"。
 */

import * as React from "react"
import { ChevronDownIcon, ChevronRightIcon, SearchIcon, CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type TreeSelectNode = {
  value: string
  label: string
  children?: TreeSelectNode[]
}

export interface TreeSelectProps {
  data: TreeSelectNode[]
  value?: string[]
  onChange?: (values: string[]) => void
  multiple?: boolean
  placeholder?: string
  className?: string
  height?: number
}

/** 收集某节点的全部后代 value */
function collect(node: TreeSelectNode): string[] {
  const out = [node.value]
  for (const c of node.children ?? []) out.push(...collect(c))
  return out
}

export function TreeSelect({
  data,
  value = [],
  onChange,
  multiple = true,
  placeholder = "请选择",
  className,
  height = 200,
}: TreeSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [expanded, setExpanded] = React.useState<Set<string>>(new Set())
  const [selected, setSelected] = React.useState<string[]>(value)
  const [q, setQ] = React.useState("")
  const rootRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("mousedown", onDown)
    return () => window.removeEventListener("mousedown", onDown)
  }, [open])

  /** 按搜索词过滤树（保留命中节点的祖先链） */
  const filterTree = (nodes: TreeSelectNode[], needle: string): TreeSelectNode[] => {
    if (!needle) return nodes
    const out: TreeSelectNode[] = []
    for (const n of nodes) {
      const hit = n.label.includes(needle)
      const kids = n.children ? filterTree(n.children, needle) : []
      if (hit) out.push({ ...n, children: n.children })
      else if (kids.length) out.push({ ...n, children: kids })
    }
    return out
  }

  const visible = filterTree(data, q.trim())

  const toggle = (node: TreeSelectNode) => {
    const all = collect(node)
    const has = all.every((v) => selected.includes(v))
    const next = multiple
      ? has
        ? selected.filter((v) => !all.includes(v))
        : [...new Set([...selected, ...all])]
      : has
        ? []
        : [node.value]
    setSelected(next)
    onChange?.(next)
  }

  const labelOf = (v: string): string => {
    const walk = (nodes: TreeSelectNode[]): string | null => {
      for (const n of nodes) {
        if (n.value === v) return n.label
        if (n.children) {
          const hit = walk(n.children)
          if (hit) return hit
        }
      }
      return null
    }
    return walk(data) ?? v
  }

  const Row = ({ node, depth }: { node: TreeSelectNode; depth: number }) => {
    const hasKids = !!node.children?.length
    const isOpen = expanded.has(node.value)
    const isSel = selected.includes(node.value)
    return (
      <>
        <div
          className={cn(
            "flex items-center gap-1 rounded-md py-1 pr-2 text-xs transition-colors",
            isSel ? "bg-accent/60" : "hover:bg-accent/40"
          )}
          style={{ paddingLeft: 6 + depth * 14 }}
        >
          {/* 展开三角 */}
          <button
            type="button"
            onClick={() => {
              if (!hasKids) return
              const next = new Set(expanded)
              if (isOpen) next.delete(node.value)
              else next.add(node.value)
              setExpanded(next)
            }}
            className={cn("shrink-0 rounded p-0.5", !hasKids && "opacity-0")}
            aria-label={isOpen ? "收起" : "展开"}
          >
            {isOpen ? <ChevronDownIcon className="size-3" /> : <ChevronRightIcon className="size-3" />}
          </button>

          <button type="button" onClick={() => toggle(node)} className="min-w-0 flex-1 truncate text-left">
            {node.label}
          </button>

          {isSel && <CheckIcon className="size-3 shrink-0 text-primary" />}
        </div>
        {hasKids && isOpen && node.children?.map((c) => <Row key={c.value} node={c} depth={depth + 1} />)}
      </>
    )
  }

  return (
    <div ref={rootRef} className={cn("relative inline-block w-full max-w-xs", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex w-full items-center gap-2 rounded-lg border bg-background px-3 py-2 text-left text-xs transition-colors hover:bg-accent/40",
          !selected.length && "text-muted-foreground"
        )}
      >
        <span className="min-w-0 flex-1 truncate">
          {selected.length
            ? selected.length <= 2
              ? selected.map(labelOf).join("、")
              : `已选 ${selected.length} 项`
            : placeholder}
        </span>
        <ChevronDownIcon className="size-3.5 shrink-0 opacity-50" />
      </button>

      {open && (
        <div
          className="absolute left-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded-xl border bg-popover shadow-lg"
          style={{ animation: "ctx-in 120ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <div className="flex items-center gap-1.5 border-b px-2 py-1.5">
            <SearchIcon className="size-3 shrink-0 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="搜索节点"
              className="w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="overflow-y-auto p-1" style={{ maxHeight: height }}>
            {visible.length ? (
              visible.map((n) => <Row key={n.value} node={n} depth={0} />)
            ) : (
              <p className="py-4 text-center text-xs text-muted-foreground">没有匹配的节点</p>
            )}
          </div>
          {multiple && (
            <div className="flex items-center justify-between border-t px-2 py-1.5 text-[10px] text-muted-foreground">
              <span>已选 {selected.length} 项</span>
              <button type="button" onClick={() => { setSelected([]); onChange?.([]) }} className="hover:text-foreground">
                清空
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default TreeSelect
