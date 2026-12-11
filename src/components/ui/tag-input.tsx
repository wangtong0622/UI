/**
 * @gallery form
 * @label 标签输入
 * @source shadcn
 */

/**
 * 标签输入：回车/逗号确认，退格删最后一个。
 *
 * 几个易错点都处理了：
 * - 中文输入法选词时按回车不该提交（要判断 isComposing）
 * - 重复标签不重复加
 * - 到达上限后禁止再输
 */

import * as React from "react"
import { XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export interface TagInputProps {
  value?: string[]
  onChange?: (tags: string[]) => void
  placeholder?: string
  /** 最多几个 */
  max?: number
  /** 单个标签最长 */
  maxLength?: number
  /** 是否允许重复 */
  allowDuplicates?: boolean
  className?: string
  disabled?: boolean
}

export function TagInput({
  value = [],
  onChange,
  placeholder = "输入后按回车",
  max = 10,
  maxLength = 24,
  allowDuplicates = false,
  className,
  disabled = false,
}: TagInputProps) {
  const [tags, setTags] = React.useState<string[]>(value)
  const [draft, setDraft] = React.useState("")
  const [focused, setFocused] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    setTags(value)
  }, [value])

  const emit = (next: string[]) => {
    setTags(next)
    onChange?.(next)
  }

  const add = (raw: string) => {
    const t = raw.trim().slice(0, maxLength)
    if (!t) return
    if (tags.length >= max) return
    if (!allowDuplicates && tags.includes(t)) {
      setDraft("")
      return
    }
    emit([...tags, t])
    setDraft("")
  }

  const remove = (i: number) => emit(tags.filter((_, k) => k !== i))

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 中文输入法选词时回车不提交
    if (e.nativeEvent.isComposing) return

    if (e.key === "Enter" || e.key === "," || e.key === "，") {
      e.preventDefault()
      add(draft)
    } else if (e.key === "Backspace" && !draft && tags.length) {
      remove(tags.length - 1)
    }
  }

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-lg border bg-background px-2 py-1.5 text-xs transition-colors",
        focused && "ring-2 ring-ring/40",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      {tags.map((t, i) => (
        <span
          key={`${t}-${i}`}
          className="inline-flex max-w-full items-center gap-1 rounded-md bg-muted px-1.5 py-0.5"
          style={{ animation: "ctx-in 100ms ease-out both" }}
        >
          <span className="min-w-0 truncate">{t}</span>
          {!disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                remove(i)
              }}
              aria-label={`移除 ${t}`}
              className="shrink-0 rounded-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <XIcon className="size-3" />
            </button>
          )}
        </span>
      ))}

      <input
        ref={inputRef}
        value={draft}
        disabled={disabled || tags.length >= max}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => {
          setFocused(false)
          if (draft.trim()) add(draft)
        }}
        onFocus={() => setFocused(true)}
        placeholder={tags.length >= max ? `已达上限 ${max} 个` : placeholder}
        className="min-w-24 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
      />
    </div>
  )
}

export default TagInput
