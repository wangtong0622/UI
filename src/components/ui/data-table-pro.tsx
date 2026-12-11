/**
 * @gallery data
 * @label 高级表格
 * @source shadcn
 */

/**
 * 高级表格：排序 + 筛选 + 行内编辑 + 行选择，一个组件里全有。
 *
 * 为什么合并成一个：真实的业务表格这三件事总是同时需要，
 * 拆成三个组件反而让使用者难拼。
 *
 * 表格不用虚拟滚动（列少行少时没必要），
 * 超过 200 行会显示提示——超过就该分页了。
 */

import * as React from "react"
import { ArrowUpDownIcon, ArrowUpIcon, ArrowDownIcon, SearchIcon, CheckIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type Column<T> = {
  key: keyof T & string
  title: string
  width?: number
  /** 能否排序 */
  sortable?: boolean
  /** 能否在单元格里直接编辑 */
  editable?: boolean
  /** 渲染成自定义内容 */
  render?: (row: T) => React.ReactNode
  /** 列对齐 */
  align?: "left" | "right" | "center"
}

export interface DataTableProps<T extends Record<string, unknown>> {
  columns: Column<T>[]
  data: T[]
  /** 行唯一键 */
  rowKey: keyof T & string
  /** 能否多选 */
  selectable?: boolean
  /** 搜索哪些列 */
  searchableKeys?: (keyof T & string)[]
  /** 编辑后回调 */
  onEdit?: (row: T, key: string, value: unknown) => void
  className?: string
  /** 最多显示多少行（超出提示分页） */
  maxRows?: number
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey,
  selectable = false,
  searchableKeys = [],
  onEdit,
  className,
  maxRows = 200,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = React.useState<string | null>(null)
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc")
  const [q, setQ] = React.useState("")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [editing, setEditing] = React.useState<{ row: string; key: string } | null>(null)
  const [draft, setDraft] = React.useState("")

  const rows = React.useMemo(() => {
    let out = [...data]
    // 搜索
    const needle = q.trim().toLowerCase()
    if (needle && searchableKeys.length) {
      out = out.filter((r) => searchableKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(needle)))
    }
    // 排序
    if (sortKey) {
      out.sort((a, b) => {
        const av = a[sortKey]
        const bv = b[sortKey]
        const an = typeof av === "number"
        const bn = typeof bv === "number"
        const cmp = an && bn ? (av as number) - (bv as number) : String(av ?? "").localeCompare(String(bv ?? ""))
        return sortDir === "asc" ? cmp : -cmp
      })
    }
    return out
  }, [data, q, searchableKeys, sortKey, sortDir])

  const allSelected = rows.length > 0 && rows.every((r) => selected.has(String(r[rowKey])))

  const toggleAll = () => {
    if (allSelected) setSelected(new Set())
    else setSelected(new Set(rows.map((r) => String(r[rowKey]))))
  }

  const toggleOne = (id: string) => {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
  }

  const clickSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    else {
      setSortKey(key)
      setSortDir("asc")
    }
  }

  const shown = rows.slice(0, maxRows)

  return (
    <div className={cn("w-full overflow-hidden rounded-xl border", className)}>
      {/* 顶栏：搜索 + 已选统计 */}
      {(searchableKeys.length > 0 || selectable) && (
        <div className="flex items-center gap-2 border-b bg-muted/30 px-2 py-1.5">
          {searchableKeys.length > 0 && (
            <label className="flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-md border bg-background px-2">
              <SearchIcon className="size-3 shrink-0 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="搜索"
                className="w-full bg-transparent text-[11px] outline-none placeholder:text-muted-foreground"
              />
            </label>
          )}
          {selectable && (
            <span className="shrink-0 text-[10px] text-muted-foreground">
              {selected.size ? `已选 ${selected.size} / ${rows.length}` : `共 ${rows.length} 行`}
            </span>
          )}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="border-b bg-muted/40">
              {selectable && (
                <th className="w-8 px-2 py-1.5">
                  <button
                    type="button"
                    onClick={toggleAll}
                    aria-label={allSelected ? "取消全选" : "全选"}
                    className={cn(
                      "flex size-3.5 items-center justify-center rounded border transition-colors",
                      allSelected ? "border-primary bg-primary text-primary-foreground" : "border-border"
                    )}
                  >
                    {allSelected && <CheckIcon className="size-2.5" />}
                  </button>
                </th>
              )}
              {columns.map((c) => (
                <th
                  key={c.key}
                  style={{ width: c.width }}
                  className={cn(
                    "whitespace-nowrap px-2 py-1.5 text-left font-medium",
                    c.align === "right" && "text-right",
                    c.align === "center" && "text-center"
                  )}
                >
                  {c.sortable ? (
                    <button
                      type="button"
                      onClick={() => clickSort(c.key)}
                      className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                    >
                      {c.title}
                      {sortKey === c.key ? (
                        sortDir === "asc" ? <ArrowUpIcon className="size-3" /> : <ArrowDownIcon className="size-3" />
                      ) : (
                        <ArrowUpDownIcon className="size-3 opacity-30" />
                      )}
                    </button>
                  ) : (
                    c.title
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => {
              const id = String(row[rowKey])
              const isSel = selected.has(id)
              return (
                <tr key={id} className={cn("border-b last:border-0 transition-colors", isSel && "bg-accent/40")}>
                  {selectable && (
                    <td className="px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => toggleOne(id)}
                        aria-label={isSel ? "取消选中" : "选中"}
                        className={cn(
                          "flex size-3.5 items-center justify-center rounded border transition-colors",
                          isSel ? "border-primary bg-primary text-primary-foreground" : "border-border"
                        )}
                      >
                        {isSel && <CheckIcon className="size-2.5" />}
                      </button>
                    </td>
                  )}
                  {columns.map((c) => {
                    const isEditing = editing?.row === id && editing.key === c.key
                    const raw = row[c.key]
                    return (
                      <td
                        key={c.key}
                        className={cn(
                          "px-2 py-1.5",
                          c.align === "right" && "text-right tabular-nums",
                          c.align === "center" && "text-center",
                          c.editable && "cursor-text"
                        )}
                        onClick={() => {
                          if (!c.editable) return
                          setEditing({ row: id, key: c.key })
                          setDraft(String(raw ?? ""))
                        }}
                      >
                        {isEditing ? (
                          <span className="flex items-center gap-1">
                            <input
                              autoFocus
                              value={draft}
                              onChange={(e) => setDraft(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  onEdit?.(row, c.key, typeof raw === "number" ? Number(draft) : draft)
                                  setEditing(null)
                                } else if (e.key === "Escape") setEditing(null)
                              }}
                              className="w-full min-w-16 rounded border bg-background px-1 py-0.5 text-xs outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                onEdit?.(row, c.key, typeof raw === "number" ? Number(draft) : draft)
                                setEditing(null)
                              }}
                              className="shrink-0 text-emerald-500"
                              aria-label="确认"
                            >
                              <CheckIcon className="size-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditing(null)}
                              className="shrink-0 text-muted-foreground"
                              aria-label="取消"
                            >
                              <XIcon className="size-3" />
                            </button>
                          </span>
                        ) : c.render ? (
                          c.render(row)
                        ) : (
                          String(raw ?? "")
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
            {!shown.length && (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="py-6 text-center text-muted-foreground">
                  没有匹配的行
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {rows.length > maxRows && (
        <div className="border-t bg-muted/20 px-2 py-1 text-[10px] text-muted-foreground">
          显示前 {maxRows} 行（共 {rows.length} 行）——超过这个量建议分页
        </div>
      )}
    </div>
  )
}

export default DataTable
