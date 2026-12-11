/**
 * @gallery form
 * @label 行内编辑
 * @source shadcn
 */

/**
 * 行内编辑：点一下就变成输入框，回车保存，Esc 取消。
 *
 * 几个细节：
 * - 失焦也保存（用户点别处通常是想存）
 * - 空值可以回退到原值（避免误删成空）
 * - 类型可选 text / number / select
 */

import * as React from "react"
import { PencilIcon, CheckIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Kind = "text" | "number" | "select"

export interface EditableProps {
  value: string | number
  onChange?: (v: string | number) => void
  kind?: Kind
  /** kind=select 时的选项 */
  options?: Array<{ value: string; label: string }>
  /** 空值时占位 */
  placeholder?: string
  /** 是否允许改 */
  disabled?: boolean
  /** 前缀（比如 ¥） */
  prefix?: string
  /** 值的展示样式 */
  valueClassName?: string
  className?: string
}

export function Editable({
  value,
  onChange,
  kind = "text",
  options = [],
  placeholder = "点击编辑",
  disabled = false,
  prefix,
  valueClassName,
  className,
}: EditableProps) {
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(String(value))
  const inputRef = React.useRef<HTMLInputElement>(null)
  const selectRef = React.useRef<HTMLSelectElement>(null)

  React.useEffect(() => {
    setDraft(String(value))
  }, [value])

  React.useEffect(() => {
    if (!editing) return
    // 进入编辑态后自动聚焦并选中
    const t = window.setTimeout(() => {
      const el = kind === "select" ? selectRef.current : inputRef.current
      el?.focus()
      if (el && kind !== "select") (el as HTMLInputElement).select()
    }, 0)
    return () => window.clearTimeout(t)
  }, [editing, kind])

  const save = () => {
    const raw = draft.trim()
    if (raw === "") {
      // 空值不保存，回退
      setDraft(String(value))
      setEditing(false)
      return
    }
    const next = kind === "number" ? Number(raw) : raw
    if (next !== value) onChange?.(next)
    setEditing(false)
  }

  const cancel = () => {
    setDraft(String(value))
    setEditing(false)
  }

  if (editing) {
    return (
      <span className={cn("inline-flex items-center gap-1", className)}>
        {kind === "select" ? (
          <select
            ref={selectRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === "Enter") save()
              if (e.key === "Escape") cancel()
            }}
            className="min-w-16 rounded-md border bg-background px-1.5 py-0.5 text-xs outline-none focus:ring-2 focus:ring-ring/40"
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            ref={inputRef}
            type={kind === "number" ? "number" : "text"}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === "Enter") save()
              if (e.key === "Escape") cancel()
            }}
            className="min-w-16 rounded-md border bg-background px-1.5 py-0.5 text-xs outline-none focus:ring-2 focus:ring-ring/40"
          />
        )}
        <button
          type="button"
          // 用 mousedown 而不是 click：blur 会先触发 save，click 就到不了
          onMouseDown={(e) => {
            e.preventDefault()
            save()
          }}
          aria-label="保存"
          className="shrink-0 text-emerald-500"
        >
          <CheckIcon className="size-3" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault()
            cancel()
          }}
          aria-label="取消"
          className="shrink-0 text-muted-foreground"
        >
          <XIcon className="size-3" />
        </button>
      </span>
    )
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => setEditing(true)}
      className={cn(
        "group inline-flex items-center gap-1 rounded-md px-1 py-0.5 text-left text-xs transition-colors",
        disabled ? "cursor-default" : "hover:bg-accent/60",
        className
      )}
      title={disabled ? undefined : "点击编辑"}
    >
      {prefix && <span className="text-[10px] text-muted-foreground">{prefix}</span>}
      <span className={cn("min-w-0", valueClassName)}>{String(value) || <span className="text-muted-foreground">{placeholder}</span>}</span>
      {!disabled && (
        <PencilIcon className="size-2.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
      )}
    </button>
  )
}

export default Editable
