import { useEffect, useMemo, useState } from "react"
import { EChart, axisStyle, tooltip, useInk } from "@/charts/host"
import { Panel } from "@/gallery/frame"

const names = ["设计", "工程", "数据", "销售", "支持"]

export function ExtraForBand({ band }: { band: string }) {
  if (band === "比较类") {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="哑铃" source="ECharts"><Dumbbell /></Panel>
        <Panel title="点柱高亮" source="ECharts · 点一根"><HighlightBars /></Panel>
      </div>
    )
  }
  if (band === "趋势类") {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="阶梯线" source="ECharts"><StepLine /></Panel>
        <Panel title="时间播放" source="ECharts · 可暂停"><PlayLine /></Panel>
      </div>
    )
  }
  if (band === "分布类") {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="岭线" source="ECharts"><Ridges /></Panel>
        <Panel title="刷选散点" source="点几个人"><ScatterPick /></Panel>
      </div>
    )
  }
  if (band === "构成类") {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="下钻旭日" source="ECharts · 点一块"><SunDrill /></Panel>
        <Panel title="矩形树图" source="ECharts · 点一块"><TreeDrill /></Panel>
      </div>
    )
  }
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel title="可拖关系" source="ECharts"><DragGraph /></Panel>
      <Panel title="动态漏斗" source="ECharts · 播放"><FunnelPlay /></Panel>
    </div>
  )
}

function Dumbbell() {
  const ink = useInk()
  if (!ink) return <div className="h-64" />
  return (
    <EChart
      option={{
        tooltip: tooltip(ink),
        legend: { textStyle: { color: ink.muted } },
        grid: { left: 48, right: 16, top: 28, bottom: 24 },
        xAxis: { type: "value", ...axisStyle(ink) },
        yAxis: { type: "category", data: names, ...axisStyle(ink) },
        series: [
          { type: "bar", name: "上周", data: [20, 32, 28, 18, 24], barWidth: 6, itemStyle: { color: ink.palette[1], borderRadius: 6 } },
          { type: "bar", name: "本周", data: [36, 30, 40, 22, 33], barWidth: 6, itemStyle: { color: ink.palette[0], borderRadius: 6 } },
        ],
      }}
    />
  )
}

function HighlightBars() {
  const ink = useInk()
  const [picked, setPicked] = useState("设计")
  if (!ink) return <div className="h-64" />
  return (
    <div className="w-full">
      <EChart
        option={{
          grid: { left: 36, right: 12, top: 12, bottom: 28 },
          xAxis: { type: "category", data: names, ...axisStyle(ink) },
          yAxis: { type: "value", ...axisStyle(ink) },
          series: [{
            type: "bar",
            data: names.map((name, index) => ({
              value: 24 + index * 8,
              itemStyle: { color: name === picked ? ink.palette[3] : ink.palette[0], borderRadius: 6 },
            })),
          }],
        }}
        onClickName={setPicked}
      />
      <p className="mt-2 text-sm text-muted-foreground">高亮 {picked}</p>
    </div>
  )
}

function StepLine() {
  const ink = useInk()
  if (!ink) return <div className="h-64" />
  return (
    <EChart
      option={{
        tooltip: tooltip(ink),
        grid: { left: 36, right: 12, top: 12, bottom: 28 },
        xAxis: { type: "category", data: ["一", "二", "三", "四", "五", "六"], ...axisStyle(ink) },
        yAxis: { type: "value", ...axisStyle(ink) },
        series: [{ type: "line", step: "middle", data: [12, 18, 18, 30, 26, 40], lineStyle: { color: ink.palette[0], width: 2 }, itemStyle: { color: ink.palette[0] }, symbolSize: 8 }],
      }}
    />
  )
}

export function PlayLine() {
  const ink = useInk()
  const [frame, setFrame] = useState(2)
  const [run, setRun] = useState(true)
  useEffect(() => {
    if (!run) return
    const timer = window.setInterval(() => setFrame((value) => (value + 1) % 6), 700)
    return () => window.clearInterval(timer)
  }, [run])
  const full = [8, 14, 12, 22, 18, 30]
  if (!ink) return <div className="h-64" />
  return (
    <div className="w-full">
      <button type="button" className="mb-2 rounded-md border px-2 py-1 text-xs" onClick={() => setRun((value) => !value)}>{run ? "暂停" : "播放"}</button>
      <EChart
        option={{
          animationDurationUpdate: 400,
          grid: { left: 36, right: 12, top: 12, bottom: 28 },
          xAxis: { type: "category", data: ["一", "二", "三", "四", "五", "六"].slice(0, frame + 1), ...axisStyle(ink) },
          yAxis: { type: "value", max: 40, ...axisStyle(ink) },
          series: [{ type: "line", data: full.slice(0, frame + 1), areaStyle: { color: ink.palette[0], opacity: 0.15 }, lineStyle: { color: ink.palette[0] }, itemStyle: { color: ink.palette[0] } }],
        }}
      />
    </div>
  )
}

function Ridges() {
  const ink = useInk()
  if (!ink) return <div className="h-64" />
  return (
    <EChart
      option={{
        tooltip: tooltip(ink),
        legend: { textStyle: { color: ink.muted } },
        grid: { left: 36, right: 12, top: 28, bottom: 28 },
        xAxis: { type: "category", data: ["0", "1", "2", "3", "4", "5"], ...axisStyle(ink) },
        yAxis: { type: "value", ...axisStyle(ink) },
        series: names.slice(0, 3).map((name, index) => ({
          name,
          type: "line",
          stack: "ridge",
          smooth: true,
          areaStyle: { opacity: 0.35 },
          data: [2, 4, 8, 5, 3, 1].map((value) => value + index),
          color: ink.palette[index],
        })),
      }}
    />
  )
}

function ScatterPick() {
  const ink = useInk()
  const [picked, setPicked] = useState<string[]>([])
  const points = names.map((name, index) => ({ name, value: [index + 1, 10 + index * 6] }))
  if (!ink) return <div className="h-64" />
  return (
    <div className="w-full">
      <EChart
        option={{
          grid: { left: 36, right: 12, top: 12, bottom: 28 },
          xAxis: { ...axisStyle(ink) },
          yAxis: { ...axisStyle(ink) },
          series: [{
            type: "scatter",
            symbolSize: 16,
            data: points.map((point) => ({
              name: point.name,
              value: point.value,
              itemStyle: { color: picked.includes(point.name) ? ink.palette[3] : ink.palette[0] },
            })),
          }],
        }}
        onClickName={(name) => setPicked((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])}
      />
      <p className="mt-2 text-sm text-muted-foreground">{picked.length ? `选中 ${picked.join("、")}` : "点散点加入选择"}</p>
    </div>
  )
}

const sun = {
  全部: [
    { name: "支付", value: 40 },
    { name: "登录", value: 28 },
    { name: "搜索", value: 18 },
  ],
  支付: [
    { name: "超时", value: 22 },
    { name: "重试", value: 18 },
  ],
  登录: [
    { name: "验证码", value: 16 },
    { name: "密码", value: 12 },
  ],
  搜索: [
    { name: "索引", value: 10 },
    { name: "缓存", value: 8 },
  ],
}

function SunDrill() {
  const ink = useInk()
  const [key, setKey] = useState<keyof typeof sun>("全部")
  if (!ink) return <div className="h-64" />
  return (
    <div className="w-full">
      <EChart
        option={{
          tooltip: tooltip(ink),
          series: [{ type: "sunburst", radius: [0, "78%"], data: sun[key].map((item) => ({ ...item, children: key === "全部" ? [{ name: "明细", value: item.value }] : undefined })), color: ink.palette }],
        }}
        onClickName={(name) => {
          if (name === "支付" || name === "登录" || name === "搜索") setKey(name)
        }}
      />
      {key !== "全部" && <button type="button" className="mt-2 text-xs underline" onClick={() => setKey("全部")}>返回</button>}
    </div>
  )
}

export function TreeDrill() {
  const ink = useInk()
  const [key, setKey] = useState<keyof typeof sun>("全部")
  if (!ink) return <div className="h-64" />
  return (
    <div className="w-full">
      <EChart
        option={{
          tooltip: tooltip(ink),
          series: [{ type: "treemap", roam: false, nodeClick: false, breadcrumb: { show: false }, data: sun[key], color: ink.palette }],
        }}
        onClickName={(name) => {
          if (name === "支付" || name === "登录" || name === "搜索") setKey(name)
        }}
      />
      <p className="mt-2 text-sm text-muted-foreground">{key === "全部" ? "点一块下钻" : key} {key !== "全部" && <button type="button" className="ml-2 underline" onClick={() => setKey("全部")}>返回</button>}</p>
    </div>
  )
}

function DragGraph() {
  const ink = useInk()
  if (!ink) return <div className="h-64" />
  return (
    <EChart
      option={{
        series: [{
          type: "graph",
          layout: "force",
          roam: true,
          draggable: true,
          label: { show: true, color: ink.text },
          lineStyle: { color: ink.border },
          itemStyle: { color: ink.palette[0] },
          force: { repulsion: 120 },
          data: names.map((name) => ({ name })),
          links: [{ source: "设计", target: "工程" }, { source: "工程", target: "数据" }, { source: "数据", target: "销售" }, { source: "销售", target: "支持" }],
        }],
      }}
    />
  )
}

function FunnelPlay() {
  const ink = useInk()
  const [frame, setFrame] = useState(0)
  const [run, setRun] = useState(true)
  const steps = useMemo(() => [
    [{ name: "访问", value: 100 }, { name: "注册", value: 70 }, { name: "试用", value: 40 }, { name: "付费", value: 18 }],
    [{ name: "访问", value: 100 }, { name: "注册", value: 62 }, { name: "试用", value: 36 }, { name: "付费", value: 22 }],
  ], [])
  useEffect(() => {
    if (!run) return
    const timer = window.setInterval(() => setFrame((value) => (value + 1) % steps.length), 900)
    return () => window.clearInterval(timer)
  }, [run, steps.length])
  if (!ink) return <div className="h-64" />
  return (
    <div className="w-full">
      <button type="button" className="mb-2 rounded-md border px-2 py-1 text-xs" onClick={() => setRun((value) => !value)}>{run ? "暂停" : "播放"}</button>
      <EChart option={{ animationDurationUpdate: 500, tooltip: tooltip(ink), series: [{ type: "funnel", left: "10%", width: "80%", data: steps[frame], itemStyle: { borderColor: ink.card, borderWidth: 2 }, color: ink.palette }] }} />
    </div>
  )
}

export function DualRadar() {
  const ink = useInk()
  if (!ink) return <div className="h-64" />
  return (
    <EChart
      option={{
        tooltip: tooltip(ink),
        legend: { textStyle: { color: ink.muted } },
        radar: { indicator: names.map((name) => ({ name, max: 100 })), axisName: { color: ink.muted } },
        series: [{ type: "radar", data: [
          { name: "本周", value: [70, 62, 80, 54, 66], lineStyle: { color: ink.palette[0] }, itemStyle: { color: ink.palette[0] } },
          { name: "上周", value: [50, 74, 60, 48, 70], lineStyle: { color: ink.palette[1] }, itemStyle: { color: ink.palette[1] } },
        ] }],
      }}
    />
  )
}

export function BrushFilter() {
  const ink = useInk()
  const [min, setMin] = useState(0)
  const rows = names.map((name, index) => ({ name, value: 12 + index * 9 }))
  const visible = rows.filter((row) => row.value >= min)
  if (!ink) return <div className="h-64" />
  return (
    <div className="w-full">
      <label className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
        至少 {min} 人
        <input type="range" min={0} max={40} value={min} onChange={(event) => setMin(Number(event.target.value))} />
      </label>
      <EChart
        option={{
          grid: { left: 36, right: 12, top: 12, bottom: 28 },
          xAxis: { type: "category", data: visible.map((row) => row.name), ...axisStyle(ink) },
          yAxis: { type: "value", ...axisStyle(ink) },
          series: [{ type: "bar", data: visible.map((row) => row.value), itemStyle: { color: ink.palette[0], borderRadius: 6 } }],
        }}
      />
    </div>
  )
}
