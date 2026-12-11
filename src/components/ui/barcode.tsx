/**
 * @gallery media
 * @label 条码
 * @source shadcn
 */

/**
 * 条码生成（Code 128）。
 *
 * 自己实现编码：Code 128 用一张 107 项的「条空宽度表」，
 * 每项 6 个数字交替表示条宽/空宽。编码流程是
 * 起始符 → 数据符 → 校验位 → 停止符。
 *
 * 校验位不能省：扫码枪靠它判断读到的对不对。
 */

import * as React from "react"
import { cn } from "@/lib/utils"

/** Code 128 的条空宽度表（索引即字符值） */
const PATTERNS: string[] = [
  "212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312", "132212",
  "221213", "221312", "231212", "112232", "122132", "122231", "113222", "123122", "123221",
  "223211", "221132", "221231", "213212", "223112", "312131", "311222", "321122", "321221",
  "312212", "322112", "322211", "212123", "212321", "232121", "111323", "131123", "131321",
  "112313", "132113", "132311", "211313", "231113", "231311", "112133", "112331", "132131",
  "113123", "113321", "133121", "313121", "211331", "231131", "213113", "213311", "213131",
  "311123", "311321", "331121", "312113", "312311", "332111", "314111", "221411", "431111",
  "111224", "111422", "121124", "121421", "141122", "141221", "112214", "112412", "122114",
  "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111", "111242",
  "121142", "121241", "114212", "124112", "124211", "411212", "421112", "421211", "212141",
  "214121", "412121", "111143", "111341", "131141", "114113", "114311", "411113", "411311",
  "113141", "114131", "311141", "411131", "211412", "211214", "211232", "2331112",
]

const START_B = 104
const STOP = 106

/** 把文本编成 Code 128（Code B 码集）的字节序列 */
function encode128(text: string): number[] {
  // Code B 覆盖 ASCII 32-127，超出范围的内容直接过滤
  const codes: number[] = [START_B]
  for (const ch of text) {
    const v = ch.charCodeAt(0) - 32
    if (v < 0 || v > 95) continue
    codes.push(v)
  }
  // 校验位 = (起始符 + Σ(位置×字符值)) mod 103
  let sum = START_B
  for (let i = 1; i < codes.length; i++) sum += i * codes[i]
  codes.push(sum % 103)
  codes.push(STOP)
  return codes
}

/** 把编码序列展开成「模块」数组，true = 黑条 */
function toModules(codes: number[]): boolean[] {
  const out: boolean[] = []
  for (const c of codes) {
    const pattern = PATTERNS[c]
    if (!pattern) continue
    let isBar = true
    for (const d of pattern) {
      const n = Number(d)
      for (let i = 0; i < n; i++) out.push(isBar)
      isBar = !isBar
    }
  }
  return out
}

export interface BarcodeProps {
  value: string
  /** 整体宽度 */
  width?: number
  /** 条码高度（不含文字） */
  height?: number
  /** 前景/背景色 */
  color?: string
  background?: string
  /** 是否在下方显示原文 */
  showText?: boolean
  className?: string
}

export function Barcode({
  value,
  width = 220,
  height = 56,
  color = "#0f172a",
  background = "#ffffff",
  showText = true,
  className,
}: BarcodeProps) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const textH = showText ? 14 : 0

  React.useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const modules = toModules(encode128(value || "0"))
    if (!modules.length) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * dpr
    canvas.height = (height + textH) * dpr
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.scale(dpr, dpr)

    ctx.fillStyle = background
    ctx.fillRect(0, 0, width, height + textH)

    // 模块宽度按总宽算，不足 1px 时向下取整保证清晰
    const modW = Math.max(1, Math.floor(width / modules.length))
    const drawW = modW * modules.length
    const offsetX = Math.floor((width - drawW) / 2)

    ctx.fillStyle = color
    for (let i = 0; i < modules.length; i++) {
      if (!modules[i]) continue
      ctx.fillRect(offsetX + i * modW, 0, modW, height)
    }

    // 原文居中在下方
    if (showText) {
      ctx.fillStyle = color
      ctx.font = "10px ui-monospace, SFMono-Regular, monospace"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(value, width / 2, height + textH / 2 + 1)
    }
  }, [value, width, height, color, background, textH, showText])

  return (
    <div className={cn("inline-block", className)}>
      <canvas ref={ref} style={{ width, height: height + textH }} className="block" />
    </div>
  )
}

export default Barcode
