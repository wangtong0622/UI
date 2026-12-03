import { useEffect, useRef, useState } from "react"
import * as echarts from "echarts"
import type { EChartsCoreOption } from "echarts"
import {
  CandlestickSeries,
  ColorType,
  createChart,
  type CandlestickData,
  type Time,
} from "lightweight-charts"

export type Ink = {
  text: string
  muted: string
  border: string
  card: string
  palette: string[]
}

function cssColorToRgb(value: string): string {
  const canvas = document.createElement("canvas")
  canvas.width = 1
  canvas.height = 1
  const context = canvas.getContext("2d")
  if (!context || value.length === 0) return value
  context.fillStyle = "#000000"
  context.fillStyle = value
  const assigned = context.fillStyle
  if (typeof assigned === "string" && !assigned.includes("oklch") && !assigned.includes("oklab")) {
    return assigned
  }
  context.fillRect(0, 0, 1, 1)
  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
  const opacity = Math.round((alpha / 255) * 1000) / 1000
  return `rgba(${red}, ${green}, ${blue}, ${opacity})`
}

export function useInk(): Ink | null {
  const [ink, setInk] = useState<Ink | null>(null)

  useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.documentElement)
      const pick = (name: string) =>
        cssColorToRgb(style.getPropertyValue(name).trim())
      const palette = [1, 2, 3, 4, 5].map((index) => pick(`--chart-${index}`))
      if (palette.some((color) => color.length === 0)) return
      setInk({
        text: pick("--foreground"),
        muted: pick("--muted-foreground"),
        border: pick("--border"),
        card: pick("--card"),
        palette,
      })
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    })
    return () => observer.disconnect()
  }, [])

  return ink
}

export function EChart({
  option,
  className,
  onClickName,
}: {
  option: EChartsCoreOption
  className?: string
  onClickName?: (name: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState<string | null>(null)
  const clickRef = useRef(onClickName)
  clickRef.current = onClickName

  useEffect(() => {
    const node = ref.current
    if (!node) return
    let chart: echarts.ECharts | null = null
    const onClick = (params: unknown) => {
      const name = (params as { name?: string }).name
      if (name) clickRef.current?.(name)
    }
    try {
      chart = echarts.init(node, undefined, { renderer: "canvas" })
      chart.setOption(option)
      chart.on("click", onClick)
    } catch (error) {
      setFailed(error instanceof Error ? error.message : "图表没有画出来")
      chart?.dispose()
      return
    }
    const observer = new ResizeObserver(() => chart?.resize())
    observer.observe(node)
    return () => {
      observer.disconnect()
      chart?.off("click", onClick)
      chart?.dispose()
    }
  }, [option])

  if (failed) {
    return <p className="text-sm text-muted-foreground">{failed}</p>
  }

  return <div ref={ref} className={className ?? "h-64 w-full"} />
}

export function axisStyle(ink: Ink) {
  return {
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: ink.muted, fontSize: 11 },
    splitLine: {
      lineStyle: { color: ink.border, type: "dashed" as const },
    },
  }
}

export function tooltip(ink: Ink) {
  return {
    backgroundColor: ink.card,
    borderColor: ink.border,
    borderWidth: 1,
    textStyle: { color: ink.text, fontSize: 12 },
  }
}

function candles(): CandlestickData<Time>[] {
  let price = 102
  const start = new Date("2026-08-03T00:00:00Z")
  const rows: CandlestickData<Time>[] = []
  for (let index = 0; index < 70; index += 1) {
    const open = price
    const wave = Math.sin(index / 6) * 1.6 + (index > 28 ? 0.55 : -0.15)
    const close = Math.round((open + wave + ((index * 13) % 5) - 2) * 100) / 100
    const high = Math.round((Math.max(open, close) + 1.4) * 100) / 100
    const low = Math.round((Math.min(open, close) - 1.15) * 100) / 100
    const day = new Date(start)
    day.setUTCDate(start.getUTCDate() + index)
    rows.push({
      time: day.toISOString().slice(0, 10),
      open: Math.round(open * 100) / 100,
      high,
      low,
      close,
    })
    price = close
  }
  return rows
}

const candleRows = candles()

export function CandleChart({ ink }: { ink: Ink }) {
  const ref = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState<string | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    let chart: ReturnType<typeof createChart> | null = null
    try {
      chart = createChart(node, {
        autoSize: true,
        layout: {
          background: { type: ColorType.Solid, color: "transparent" },
          textColor: ink.muted,
          fontFamily: "Geist Variable, sans-serif",
          fontSize: 11,
        },
        grid: {
          vertLines: { visible: false },
          horzLines: { color: ink.border },
        },
        rightPriceScale: { borderVisible: false },
        timeScale: { borderVisible: false },
        crosshair: {
          vertLine: { color: ink.muted, labelBackgroundColor: ink.text },
          horzLine: { color: ink.muted, labelBackgroundColor: ink.text },
        },
      })
      const series = chart.addSeries(CandlestickSeries, {
        upColor: ink.palette[1],
        downColor: ink.palette[3],
        borderVisible: false,
        wickUpColor: ink.palette[1],
        wickDownColor: ink.palette[3],
      })
      series.setData(candleRows)
      chart.timeScale().fitContent()
    } catch (error) {
      chart?.remove()
      chart = null
      setFailed(error instanceof Error ? error.message : "股价图没有画出来")
    }
    return () => chart?.remove()
  }, [ink])

  if (failed) {
    return <p className="text-sm text-muted-foreground">{failed}</p>
  }

  return <div ref={ref} className="h-64 w-full" />
}
