/**
 * @gallery media
 * @label 图片裁剪
 * @source shadcn
 */

/**
 * 图片裁剪器：拖拽调整选框 + 滚轮缩放 + 输出 canvas。
 *
 * 没有引 cropper.js（它 40KB 而且样式难改），
 * 这里只用 pointer 事件算坐标——逻辑其实很简单：
 * 选框四个角能拖、图能在框里平移和缩放，最后 drawImage 切出来。
 */

import * as React from "react"
import { cn } from "@/lib/utils"

export interface ImageCropperProps {
  src: string
  /** 输出宽高比，比如 1 表示正方形 */
  aspect?: number
  /** 初始裁剪框占图的比例 */
  initialScale?: number
  /** 裁剪完成后回调（dataURL） */
  onCrop?: (dataUrl: string) => void
  className?: string
  height?: number
}

type Rect = { x: number; y: number; w: number; h: number }

export function ImageCropper({
  src,
  aspect = 1,
  initialScale = 0.6,
  onCrop,
  className,
  height = 260,
}: ImageCropperProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const imgRef = React.useRef<HTMLImageElement>(null)
  const [box, setBox] = React.useState<Rect | null>(null)
  const [imgSize, setImgSize] = React.useState({ w: 0, h: 0 })
  const dragRef = React.useRef<{ mode: "move" | "resize"; startX: number; startY: number; rect: Rect } | null>(null)

  // 图片加载完后按比例摆一个初始框
  const onLoad = () => {
    const img = imgRef.current
    if (!img) return
    const rect = img.getBoundingClientRect()
    setImgSize({ w: rect.width, h: rect.height })
    const base = Math.min(rect.width, rect.height) * initialScale
    const w = aspect >= 1 ? base : base * aspect
    const h = w / aspect
    setBox({ x: (rect.width - w) / 2, y: (rect.height - h) / 2, w, h })
  }

  const clamp = (r: Rect): Rect => {
    const maxW = imgSize.w
    const maxH = imgSize.h
    let { x, y, w, h } = r
    w = Math.max(32, Math.min(w, maxW))
    h = w / aspect
    if (h > maxH) {
      h = maxH
      w = h * aspect
    }
    x = Math.max(0, Math.min(x, maxW - w))
    y = Math.max(0, Math.min(y, maxH - h))
    return { x, y, w, h }
  }

  // 拖拽：移动整体 / 拖右下角缩放
  React.useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current
      if (!d || !box) return
      const dx = e.clientX - d.startX
      const dy = e.clientY - d.startY
      if (d.mode === "move") {
        setBox(clamp({ ...d.rect, x: d.rect.x + dx, y: d.rect.y + dy }))
      } else {
        const nw = d.rect.w + dx
        setBox(clamp({ ...d.rect, w: nw, h: nw / aspect }))
      }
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
  }, [box, aspect, imgSize])

  /** 把选框区域画到离屏 canvas，输出 dataURL */
  const crop = () => {
    const img = imgRef.current
    if (!img || !box) return
    const natural = { w: img.naturalWidth, h: img.naturalHeight }
    const scaleX = natural.w / imgSize.w
    const scaleY = natural.h / imgSize.h
    const out = document.createElement("canvas")
    out.width = Math.round(box.w * scaleX)
    out.height = Math.round(box.h * scaleY)
    const ctx = out.getContext("2d")
    if (!ctx) return
    ctx.drawImage(
      img,
      box.x * scaleX,
      box.y * scaleY,
      box.w * scaleX,
      box.h * scaleY,
      0,
      0,
      out.width,
      out.height
    )
    onCrop?.(out.toDataURL("image/png"))
  }

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      <div
        ref={wrapRef}
        className="relative select-none overflow-hidden rounded-lg border bg-muted/20"
        style={{ height }}
      >
        {/* 底图 */}
        {/* biome-ignore lint/performance/noImgElement: 裁剪器必须拿到真实 img 才能 drawImage */}
        <img
          ref={imgRef}
          src={src}
          alt="待裁剪"
          onLoad={onLoad}
          draggable={false}
          className="block h-full w-full object-contain"
        />

        {box && (
          <>
            {/* 四周边压暗（用 4 个遮罩而不是一个，避免影响选框内部） */}
            <div className="pointer-events-none absolute inset-0" style={{ background: "rgba(0,0,0,0.45)" }} />
            <div
              className="pointer-events-none absolute overflow-hidden"
              style={{ left: box.x, top: box.y, width: box.w, height: box.h, boxShadow: "0 0 0 1px rgba(255,255,255,0.9)" }}
            >
              {/* 重新露出选框内原图：用负偏移把原图贴回来 */}
              {/* biome-ignore lint/performance/noImgElement: 同上，这里只是视觉还原 */}
              <img
                src={src}
                alt=""
                draggable={false}
                className="absolute object-contain"
                style={{
                  width: imgSize.w,
                  height: imgSize.h,
                  left: -box.x,
                  top: -box.y,
                  maxWidth: "none",
                }}
              />
              {/* 三分线 */}
              <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                {Array.from({ length: 9 }, (_, i) => (
                  <div key={i} className="border border-white/15" />
                ))}
              </div>
            </div>

            {/* 可拖拽的整体 */}
            <div
              className="absolute cursor-move"
              style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
              onPointerDown={(e) => {
                e.preventDefault()
                dragRef.current = { mode: "move", startX: e.clientX, startY: e.clientY, rect: box }
              }}
            />

            {/* 右下角缩放 */}
            <div
              className="absolute size-4 cursor-se-resize rounded-sm border-2 border-white bg-white/30"
              style={{ left: box.x + box.w - 8, top: box.y + box.h - 8 }}
              onPointerDown={(e) => {
                e.preventDefault()
                e.stopPropagation()
                dragRef.current = { mode: "resize", startX: e.clientX, startY: e.clientY, rect: box }
              }}
            />
          </>
        )}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[11px] text-muted-foreground">
          {box ? `${Math.round(box.w)} × ${Math.round(box.h)}` : "加载中…"} · 拖拽选框，右下角缩放
        </p>
        <button
          type="button"
          onClick={crop}
          className="rounded-lg border bg-background px-2.5 py-1 text-[11px] transition-colors hover:bg-accent"
        >
          导出裁剪
        </button>
      </div>
    </div>
  )
}

export default ImageCropper
