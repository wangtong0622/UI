/**
 * @gallery fx
 * @label 水印
 * @source shadcn
 */

/**
 * 平铺水印。用 canvas 画一张图再当背景平铺——
 * 比每个字符都渲染成 DOM 元素省得多（一屏几百个字符，
 * 用 DOM 会有几百个节点，用背景图只要 1 个）。
 */

import * as React from "react"
import { cn } from "@/lib/utils"

export interface WatermarkProps {
  text: string
  /** 字号 */
  fontSize?: number
  /** 旋转角度（度） */
  rotate?: number
  /** 两处水印的水平/垂直间距 */
  gapX?: number
  gapY?: number
  /** 不透明度 0-1 */
  opacity?: number
  color?: string
  children?: React.ReactNode
  className?: string
}

export function Watermark({
  text,
  fontSize = 13,
  rotate = -22,
  gapX = 130,
  gapY = 110,
  opacity = 0.12,
  color = "currentColor",
  children,
  className = "",
}: WatermarkProps) {
  const [url, setUrl] = React.useState<string>("")

  React.useEffect(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = gapX
    const h = gapY
    const canvas = document.createElement("canvas")
    canvas.width = w * dpr
    canvas.height = h * dpr
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.scale(dpr, dpr)
    ctx.font = `${fontSize}px ui-sans-serif, system-ui, sans-serif`
    ctx.fillStyle = color
    ctx.textBaseline = "middle"
    // 画在格子中央，并按角度旋转
    ctx.translate(w / 2, h / 2)
    ctx.rotate((rotate * Math.PI) / 180)
    const tw = ctx.measureText(text).width
    ctx.fillText(text, -tw / 2, 0)
    setUrl(canvas.toDataURL("image/png"))
  }, [text, fontSize, rotate, gapX, gapY, color])

  const inner = children ?? (
    <div className="flex h-full w-full flex-col justify-center gap-1.5 rounded-lg bg-card p-4 text-xs">
      <p className="font-medium">季度经营报告</p>
      <p className="text-muted-foreground">营收 ¥2,840 万 · 同比 +24.8%</p>
      <p className="text-muted-foreground">新增客户 1,284 · 流失 216</p>
      <p className="text-muted-foreground">以上数据仅限内部查阅</p>
    </div>
  )

  return (
    <div className={cn("relative", className)}>
      {inner}
      {/* 水印层不拦鼠标 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: url ? `url("${url}")` : undefined,
          backgroundRepeat: "repeat",
          backgroundSize: `${gapX}px ${gapY}px`,
          opacity,
          mixBlendMode: "multiply",
        }}
      />
    </div>
  )
}

export default Watermark
