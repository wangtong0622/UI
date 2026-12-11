/**
 * @gallery nav
 * @label 返回顶部
 * @source shadcn
 */

/**
 * 返回顶部按钮。
 *
 * 两个细节值得做对：
 * 1. 滚动不到阈值时完全不出现（不要常驻）
 * 2. 有进度环——用户能看到"我在这页的哪个位置"
 */

import * as React from "react"
import { ArrowUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export interface BackTopProps {
  /** 滚动多少像素后出现 */
  threshold?: number
  /** 按钮大小 */
  size?: number
  className?: string
  /** 自定义滚回哪里（默认 window） */
  targetSelector?: string
  /** 演示用：强制显示（在画廊里不滚页面也能看见） */
  demoAlwaysVisible?: boolean
}

export function BackTop({ threshold = 240, size = 44, className, targetSelector, demoAlwaysVisible = false }: BackTopProps) {
  const [visible, setVisible] = React.useState(demoAlwaysVisible)
  const [progress, setProgress] = React.useState(demoAlwaysVisible ? 0.62 : 0)

  React.useEffect(() => {
    const getEl = () => (targetSelector ? document.querySelector<HTMLElement>(targetSelector) : null)

    const calc = () => {
      const el = getEl()
      const top = el ? el.scrollTop : window.scrollY
      const height = el
        ? el.scrollHeight - el.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight
      if (demoAlwaysVisible) return
      setVisible(top > threshold)
      setProgress(height > 0 ? Math.min(1, top / height) : 0)
    }

    calc()
    const target: EventTarget = getEl() ?? window
    target.addEventListener("scroll", calc, { passive: true })
    window.addEventListener("resize", calc)
    return () => {
      target.removeEventListener("scroll", calc)
      window.removeEventListener("resize", calc)
    }
  }, [threshold, targetSelector, demoAlwaysVisible])

  const R = (size - 8) / 2
  const C = 2 * Math.PI * R

  return (
    <button
      type="button"
      aria-label="返回顶部"
      onClick={() => {
        const el = targetSelector ? document.querySelector<HTMLElement>(targetSelector) : null
        if (el) el.scrollTo({ top: 0, behavior: "smooth" })
        else window.scrollTo({ top: 0, behavior: "smooth" })
      }}
      style={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(10px) scale(0.9)",
        pointerEvents: visible ? "auto" : "none",
      }}
      className={cn(
        "relative flex items-center justify-center rounded-full border bg-background text-foreground shadow-lg transition-all duration-200",
        "hover:bg-accent",
        className
      )}
    >
      {/* 进度环 */}
      <svg className="absolute inset-0 -rotate-90" width={size} height={size} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="currentColor" strokeOpacity={0.12} strokeWidth="2" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={`${progress * C} ${C}`}
        />
      </svg>
      <ArrowUpIcon className="size-4" />
    </button>
  )
}

export default BackTop
