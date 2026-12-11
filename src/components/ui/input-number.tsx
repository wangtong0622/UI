/**
 * @gallery form
 * @label 数字输入
 * @source shadcn
 */

/**
 * 数字输入框：加减按钮 + 步长 + 边界 + 长按连发。
 *
 * 细节：滚轮不该改值（会误触），
 * 但按住加减按钮要连续加（连续点几十下很烦）。
 */

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export interface InputNumberProps {
  value?: number
  onChange?: (v: number) => void
  min?: number
  max?: number
  step?: number
  /** 小数位 */
  precision?: number
  /** 前缀（比如 ¥） */
  prefix?: string
  /** 后缀（比如 %） */
  suffix?: string
  disabled?: boolean
  className?: string
  /** 宽窄两种尺寸 */
  size?: "sm" | "md"
}

export function InputNumber({
  value = 0,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  precision = 0,
  prefix,
  suffix,
  disabled = false,
  className,
  size = "md",
}: InputNumberProps) {
  const [text, setText] = React.useState(String(value))
  const holdRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    setText(String(value))
  }, [value])

  const clamp = (n: number) => Math.min(max, Math.max(min, Number(n.toFixed(precision))))

  const commit = (n: number) => {
    const v = clamp(n)
    setText(String(v))
    onChange?.(v)
  }

  const bump = (dir: 1 | -1) => {
    const cur = Number(text) || 0
    commit(cur + dir * step)
  }

  /** 按住时每 80ms 连续加，松手停 */
  const startHold = (dir: 1 | -1) => {
    bump(dir)
    holdRef.current = window.setInterval(() => bump(dir), 80)
  }
  const stopHold = () => {
    if (holdRef.current !== null) {
      window.clearInterval(holdRef.current)
      holdRef.current = null
    }
  }

  React.useEffect(() => () => stopHold(), [])

  const disabledInc = value >= max
  const disabledDec = value <= min
  const h = size === "sm" ? "h-7" : "h-9"

  return (
    <div
      className={cn(
        "inline-flex items-center overflow-hidden rounded-lg border bg-background",
        h,
        disabled && "opacity-50",
        className
      )}
    >
      <button
        type="button"
        aria-label="减少"
        disabled={disabled || disabledDec}
        onPointerDown={() => startHold(-1)}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        className={cn(
          "flex h-full shrink-0 items-center justify-center px-2 text-muted-foreground transition-colors",
          disabled || disabledDec ? "cursor-not-allowed opacity-40" : "hover:bg-accent hover:text-foreground"
        )}
      >
        <MinusIcon className="size-3" />
      </button>

      <div className="flex min-w-0 flex-1 items-center justify-center gap-0.5 px-1">
        {prefix && <span className="text-[11px] text-muted-foreground">{prefix}</span>}
        <input
          value={text}
          disabled={disabled}
          onChange={(e) => {
            const raw = e.target.value
            // 允许中间态（"-" 或 "1."），提交时再校验
            if (/^-?\d*(\.)?\d*$/.test(raw)) {
              setText(raw)
              if (raw !== "" && raw !== "-" && raw !== ".") commit(Number(raw))
            }
          }}
          onBlur={() => {
            if (text === "" || text === "-") commit(min === -Infinity ? 0 : min)
            else commit(Number(text))
          }}
          // 滚轮会误触改值，直接拦掉
          onWheel={(e) => e.currentTarget.blur()}
          className={cn(
            "w-full min-w-8 bg-transparent text-center font-mono tabular-nums outline-none",
            size === "sm" ? "text-xs" : "text-sm"
          )}
        />
        {suffix && <span className="text-[11px] text-muted-foreground">{suffix}</span>}
      </div>

      <button
        type="button"
        aria-label="增加"
        disabled={disabled || disabledInc}
        onPointerDown={() => startHold(1)}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        className={cn(
          "flex h-full shrink-0 items-center justify-center px-2 text-muted-foreground transition-colors",
          disabled || disabledInc ? "cursor-not-allowed opacity-40" : "hover:bg-accent hover:text-foreground"
        )}
      >
        <PlusIcon className="size-3" />
      </button>
    </div>
  )
}

export default InputNumber
