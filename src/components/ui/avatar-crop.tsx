/**
 * @gallery media
 * @label 头像裁剪
 * @source shadcn
 */

/**
 * 头像裁剪：圆形预览 + 缩放 + 平移。
 *
 * 和通用图片裁剪的区别：
 * - 约束永远是 1:1 的正方形区域，但预览是圆的
 * - 输出固定尺寸（默认 256×256），不用用户操心
 * - 拖拽是「移动图片」而不是「移动选框」——更符合头像上传的直觉
 */

import * as React from "react"
import { ZoomInIcon, ZoomOutIcon, RotateCcwIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export interface AvatarCropProps {
  src: string
  /** 输出边长 */
  size?: number
  /** 预览直径 */
  previewSize?: number
  /** 裁剪完成回调 */
  onCrop?: (dataUrl: string) => void
  className?: string
}

export function AvatarCrop({
  src,
  size = 256,
  previewSize = 200,
  onCrop,
  className,
}: AvatarCropProps) {
  const viewRef = React.useRef<HTMLDivElement>(null)
  const imgRef = React.useRef<HTMLImageElement>(null)
  const [scale, setScale] = React.useState(1)
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })
  const [baseScale, setBaseScale] = React.useState(1)
  const dragRef = React.useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)

  // 图片加载后算出"刚好铺满圆形"的基准缩放
  const onLoad = () => {
    const img = imgRef.current
    if (!img) return
    const s = Math.max(previewSize / img.naturalWidth, previewSize / img.naturalHeight)
    setBaseScale(s)
    setScale(1)
    setOffset({ x: 0, y: 0 })
  }

  const clampOffset = (o: { x: number; y: number }, sc: number) => {
    const img = imgRef.current
    if (!img) return o
    const w = img.naturalWidth * baseScale * sc
    const h = img.naturalHeight * baseScale * sc
    const maxX = Math.max(0, (w - previewSize) / 2)
    const maxY = Math.max(0, (h - previewSize) / 2)
    return {
      x: Math.min(maxX, Math.max(-maxX, o.x)),
      y: Math.min(maxY, Math.max(-maxY, o.y)),
    }
  }

  // 拖拽平移
  React.useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current
      if (!d) return
      setOffset(clampOffset({ x: d.ox + (e.clientX - d.x), y: d.oy + (e.clientY - d.y) }, scale))
    }
    const onUp = () => {
      dragRef.current = null
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
    }
  }, [scale, baseScale, previewSize])

  // 滚轮缩放
  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const next = Math.min(3, Math.max(1, scale - e.deltaY * 0.0015))
    setScale(next)
    setOffset((o) => clampOffset(o, next))
  }

  const crop = () => {
    const img = imgRef.current
    if (!img) return
    const out = document.createElement("canvas")
    out.width = size
    out.height = size
    const ctx = out.getContext("2d")
    if (!ctx) return

    const drawScale = (baseScale * scale) // 预览坐标 → 原图像素的比值取反
    const visW = previewSize / drawScale
    const visH = previewSize / drawScale
    const cx = img.naturalWidth / 2 - offset.x / drawScale
    const cy = img.naturalHeight / 2 - offset.y / drawScale

    ctx.drawImage(img, cx - visW / 2, cy - visH / 2, visW, visH, 0, 0, size, size)
    onCrop?.(out.toDataURL("image/png"))
  }

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      {/* 圆形裁剪区 */}
      <div
        ref={viewRef}
        onWheel={onWheel}
        onPointerDown={(e) => {
          e.preventDefault()
          dragRef.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y }
        }}
        style={{ width: previewSize, height: previewSize }}
        className="relative cursor-grab touch-none select-none overflow-hidden rounded-full border-2 border-muted bg-muted/30 active:cursor-grabbing"
      >
        {/* biome-ignore lint/performance/noImgElement: 裁剪必须拿到真实 img */}
        <img
          ref={imgRef}
          src={src}
          alt="头像预览"
          onLoad={onLoad}
          draggable={false}
          className="absolute left-1/2 top-1/2 max-w-none"
          style={{
            transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) scale(${baseScale * scale})`,
            transformOrigin: "center",
            transition: dragRef.current ? "none" : "transform 120ms ease-out",
          }}
        />
        {/* 外圈辅助线 */}
        <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
      </div>

      {/* 缩放条 */}
      <div className="flex w-full max-w-52 items-center gap-2">
        <button
          type="button"
          onClick={() => {
            const next = Math.max(1, scale - 0.2)
            setScale(next)
            setOffset((o) => clampOffset(o, next))
          }}
          aria-label="缩小"
          className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <ZoomOutIcon className="size-3.5" />
        </button>
        <input
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={scale}
          onChange={(e) => {
            const next = Number(e.target.value)
            setScale(next)
            setOffset((o) => clampOffset(o, next))
          }}
          className="h-1 min-w-0 flex-1 accent-primary"
        />
        <button
          type="button"
          onClick={() => {
            const next = Math.min(3, scale + 0.2)
            setScale(next)
            setOffset((o) => clampOffset(o, next))
          }}
          aria-label="放大"
          className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <ZoomInIcon className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            setScale(1)
            setOffset({ x: 0, y: 0 })
          }}
          aria-label="复位"
          className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <RotateCcwIcon className="size-3.5" />
        </button>
      </div>

      <div className="flex w-full max-w-52 items-center justify-between">
        <p className="text-[10px] text-muted-foreground">
          {Math.round(scale * 100)}% · 拖动调整位置
        </p>
        <button
          type="button"
          onClick={crop}
          className="rounded-lg border bg-background px-2.5 py-1 text-[11px] transition-colors hover:bg-accent"
        >
          确定
        </button>
      </div>
    </div>
  )
}

export default AvatarCrop
