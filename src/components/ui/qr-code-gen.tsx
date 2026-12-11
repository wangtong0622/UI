/**
 * @gallery media
 * @label 二维码
 * @source shadcn
 */

/**
 * 二维码生成。
 *
 * 编码用 qrcode 库（它算 Reed-Solomon 矩阵），渲染自己画 canvas——
 * 这样能控制颜色、圆角、中心 logo，而库只管把文本变成布尔矩阵。
 *
 * 注意：模块不能画圆角，圆角会让扫码识别率下降。
 */

import * as React from "react"
import QR from "qrcode"
import { cn } from "@/lib/utils"

export interface QRCodeProps {
  value: string
  /** 像素尺寸 */
  size?: number
  /** 前景色 */
  color?: string
  /** 背景色 */
  background?: string
  /** 容错级别：L(7%) M(15%) Q(25%) H(30%)，带 logo 建议用 H */
  level?: "L" | "M" | "Q" | "H"
  /** 四周留白（模块数），至少 2 才能被识别 */
  margin?: number
  /** 中心放 logo */
  logo?: React.ReactNode
  className?: string
}

export function QRCode({
  value,
  size = 160,
  color = "#0f172a",
  background = "#ffffff",
  level = "M",
  margin = 2,
  logo,
  className,
}: QRCodeProps) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const [error, setError] = React.useState(false)

  React.useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    let matrix: { size: number; data: Uint8Array }
    try {
      const q = QR.create(value || " ", { errorCorrectionLevel: level })
      matrix = { size: q.modules.size, data: q.modules.data as unknown as Uint8Array }
    } catch {
      setError(true)
      return
    }
    setError(false)

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const total = matrix.size + margin * 2
    const cell = Math.max(1, Math.floor((size * dpr) / total))
    canvas.width = cell * total
    canvas.height = cell * total
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = background
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = color
    // 一个模块一个实心方块
    for (let y = 0; y < matrix.size; y++) {
      for (let x = 0; x < matrix.size; x++) {
        if (!matrix.data[y * matrix.size + x]) continue
        ctx.fillRect((x + margin) * cell, (y + margin) * cell, cell, cell)
      }
    }
  }, [value, size, color, background, level, margin])

  return (
    <div className={cn("relative inline-block", className)} style={{ width: size, height: size }}>
      {error ? (
        <div className="flex size-full items-center justify-center rounded-md border bg-muted text-[10px] text-muted-foreground">
          内容过长，无法编码
        </div>
      ) : (
        <canvas ref={ref} style={{ width: size, height: size }} className="block rounded-md" />
      )}
      {logo && !error && (
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-background px-1.5 py-0.5 shadow-sm">
          {logo}
        </div>
      )}
    </div>
  )
}

export default QRCode
