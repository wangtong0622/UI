import { useEffect, useMemo, useState } from "react"
import { EChart, axisStyle, tooltip, useInk } from "@/charts/host"
import { BrushFilter, DualRadar, PlayLine, TreeDrill } from "@/gallery/chart-more"
import { PreviewCard } from "@/gallery/frame"

const services = ["支付", "登录", "搜索", "推送"] as const
type Service = (typeof services)[number]

const hours = ["09", "10", "11", "12", "13", "14", "15", "16"]

const series: Record<Service, number[]> = {
  支付: [12, 18, 14, 40, 36, 22, 19, 15],
  登录: [30, 28, 33, 31, 44, 38, 29, 26],
  搜索: [22, 24, 21, 19, 28, 35, 33, 30],
  推送: [8, 9, 11, 7, 16, 14, 10, 9],
}

const incidents: Record<Service, { time: string; text: string; users: number }[]> = {
  支付: [
    { time: "12:06", text: "渠道超时", users: 128 },
    { time: "12:18", text: "重试堆积", users: 86 },
    { time: "13:02", text: "恢复到基线", users: 12 },
  ],
  登录: [
    { time: "13:40", text: "验证码发送变慢", users: 54 },
    { time: "14:05", text: "短信供应商切换", users: 21 },
  ],
  搜索: [
    { time: "14:22", text: "索引延迟 40 秒", users: 17 },
  ],
  推送: [
    { time: "13:11", text: "令牌失效一批", users: 9 },
  ],
}

export function InteractiveChartsSection() {
  const ink = useInk()
  const [service, setService] = useState<Service>("支付")
  const [hour, setHour] = useState(3)
  const options = useMemo(() => (ink ? build(ink, service, hour) : null), [ink, service, hour])

  return (
    <>
      <div className="charts-tinted flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {services.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setService(name)}
              className={`rounded-full border px-3 py-1 text-sm ${
                service === name ? "bg-foreground text-background" : "bg-card"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <PreviewCard group="可缩放下钻" title={`${service} · 按小时`} source="ECharts · 点击小时看明细">
            <div className="mb-3 flex flex-wrap gap-1">
              {hours.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setHour(index)}
                  className={`rounded-md px-2 py-1 text-xs ${
                    hour === index ? "bg-foreground text-background" : "bg-muted"
                  }`}
                >
                  {label}:00
                </button>
              ))}
            </div>
            {options ? <EChart option={options.bars} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="告警窗口" source="和图表联动">
            <p className="text-sm text-muted-foreground">
              {service} · {hours[hour]}:00 · 计数 {series[service][hour]}
            </p>
            <ul className="mt-3 divide-y text-sm">
              {incidents[service].map((item) => (
                <li key={item.time} className="flex items-center justify-between py-2">
                  <span>
                    <span className="text-muted-foreground">{item.time}</span> {item.text}
                  </span>
                  <span className="tabular-nums">{item.users} 人</span>
                </li>
              ))}
            </ul>
          </PreviewCard>
        </div>
        
          <PreviewCard group="可缩放下钻" title="可缩放折线" source="ECharts · 拖动底部缩放">
            {options ? <EChart option={options.zoom} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="仪表" source="ECharts">
            {options ? <EChart option={options.gauge} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="南丁格尔玫瑰" source="ECharts · 点图例隐藏">
            {options ? <EChart option={options.rose} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="瀑布" source="ECharts">
            {options ? <EChart option={options.waterfall} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="河流图" source="ECharts">
            {options ? <EChart option={options.river} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="关系图" source="ECharts · 可拖拽">
            {options ? <EChart option={options.graph} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="日历热力" source="ECharts">
            {options ? <EChart option={options.calendar} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="平行坐标" source="ECharts · 拖轴刷选">
            {options ? <EChart option={options.parallel} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="条形竞赛" source="ECharts · 可暂停">
            <RaceChart />
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="下钻环形" source="ECharts · 点一块看明细">
            <DrillChart />
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="人数过滤" source="拖动下限，柱子跟着少">
            <BrushFilter />
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="双系列雷达" source="ECharts · 图例可点">
            <DualRadar />
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="播放折线" source="ECharts · 可暂停">
            <PlayLine />
          </PreviewCard>
          <PreviewCard group="可缩放下钻" title="树图下钻" source="ECharts · 点一块">
            <TreeDrill />
          </PreviewCard>
        
      </div>
    </>
  )
}

function RaceChart() {
  const ink = useInk()
  const [frame, setFrame] = useState(0)
  const [run, setRun] = useState(true)
  useEffect(() => {
    if (!run) return
    const timer = window.setInterval(() => setFrame((value) => (value + 1) % 30), 800)
    return () => window.clearInterval(timer)
  }, [run])
  const option = useMemo(() => {
    if (!ink) return null
    const rows = ["支付", "登录", "搜索", "推送", "网关"].map((name, index) => ({
      name,
      value: 16 + ((frame * (index + 3) + index * 7) % 70),
    }))
    rows.sort((left, right) => left.value - right.value)
    return {
      animationDurationUpdate: 600,
      grid: { left: 56, right: 16, top: 12, bottom: 16 },
      xAxis: { type: "value" as const, max: 100, ...axisStyle(ink) },
      yAxis: { type: "category" as const, data: rows.map((row) => row.name), ...axisStyle(ink) },
      series: [{
        type: "bar" as const,
        realtimeSort: true,
        data: rows.map((row) => row.value),
        itemStyle: { color: ink.palette[0], borderRadius: 6 },
      }],
    }
  }, [frame, ink])
  if (!option) return <div className="h-64" />
  return (
    <div className="w-full">
      <button type="button" className="mb-3 rounded-md border px-2 py-1 text-xs" onClick={() => setRun((value) => !value)}>
        {run ? "暂停" : "继续"}
      </button>
      <EChart option={option} />
    </div>
  )
}

function DrillChart() {
  const ink = useInk()
  const [key, setKey] = useState<"全部" | "支付" | "登录" | "搜索">("全部")
  const slices: Record<typeof key, { name: string; value: number }[]> = {
    全部: [{ name: "支付", value: 42 }, { name: "登录", value: 28 }, { name: "搜索", value: 18 }],
    支付: [{ name: "超时", value: 22 }, { name: "重试", value: 14 }, { name: "拒付", value: 6 }],
    登录: [{ name: "验证码", value: 16 }, { name: "密码", value: 12 }],
    搜索: [{ name: "索引", value: 11 }, { name: "缓存", value: 7 }],
  }
  if (!ink) return <div className="h-64" />
  return (
    <div className="w-full">
      <EChart
        option={{
          tooltip: tooltip(ink),
          series: [{
            type: "pie",
            radius: ["42%", "68%"],
            data: slices[key],
            itemStyle: { borderRadius: 6, borderColor: ink.card, borderWidth: 2 },
            color: ink.palette,
          }],
        }}
        onClickName={(name) => {
          if (name === "支付" || name === "登录" || name === "搜索") setKey(name)
        }}
      />
      <div className="mt-2 flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">{key === "全部" ? "点一块看里面" : key}</span>
        {key !== "全部" && (
          <button type="button" className="rounded-md border px-2 py-1 text-xs" onClick={() => setKey("全部")}>
            返回全部
          </button>
        )}
      </div>
    </div>
  )
}

function build(ink: Parameters<typeof axisStyle>[0], service: Service, hour: number) {
  const base = {
    backgroundColor: "transparent",
    animationDuration: 400,
    textStyle: { fontFamily: "Geist Variable, sans-serif", color: ink.muted },
    tooltip: tooltip(ink),
  }
  const color = ink.palette[services.indexOf(service) % ink.palette.length]
  const zoomData = Array.from({ length: 48 }, (_, index) => [
    `12-${String((index % 28) + 1).padStart(2, "0")}`,
    Math.round(40 + Math.sin(index / 3) * 18 + (index % 5) * 3),
  ])

  return {
    bars: {
      ...base,
      grid: { left: 36, right: 12, top: 16, bottom: 28 },
      xAxis: { type: "category", data: hours, ...axisStyle(ink) },
      yAxis: { type: "value", ...axisStyle(ink) },
      series: [
        {
          type: "bar",
          data: series[service].map((value, index) => ({
            value,
            itemStyle: { color, opacity: index === hour ? 1 : 0.45 },
          })),
          barWidth: 18,
          itemStyle: { borderRadius: [4, 4, 0, 0] },
        },
      ],
    },
    zoom: {
      ...base,
      grid: { left: 36, right: 12, top: 16, bottom: 48 },
      dataZoom: [{ type: "inside" }, { type: "slider", height: 16, bottom: 8 }],
      xAxis: { type: "category", data: zoomData.map((row) => row[0]), ...axisStyle(ink) },
      yAxis: { type: "value", ...axisStyle(ink) },
      series: [
        {
          type: "line",
          smooth: true,
          showSymbol: false,
          data: zoomData.map((row) => row[1]),
          lineStyle: { width: 1.5, color: ink.palette[1] },
          areaStyle: { color: ink.palette[1], opacity: 0.12 },
        },
      ],
    },
    gauge: {
      ...base,
      series: [
        {
          type: "gauge",
          min: 0,
          max: 100,
          progress: { show: true, width: 10 },
          axisLine: { lineStyle: { width: 10, color: [[1, ink.border]] } },
          axisTick: { show: false },
          splitLine: { length: 8, lineStyle: { color: ink.muted } },
          axisLabel: { color: ink.muted, fontSize: 10 },
          pointer: { itemStyle: { color } },
          detail: { valueAnimation: true, fontSize: 22, color: ink.text, formatter: "{value}%" },
          data: [{ value: 62 + services.indexOf(service) * 7, name: service }],
          title: { color: ink.muted, fontSize: 12 },
        },
      ],
    },
    rose: {
      ...base,
      legend: { bottom: 0, textStyle: { color: ink.muted } },
      series: [
        {
          type: "pie",
          roseType: "radius",
          radius: [24, "72%"],
          itemStyle: { borderColor: ink.card, borderWidth: 2 },
          data: services.map((name, index) => ({
            name,
            value: series[name].reduce((sum, value) => sum + value, 0),
            itemStyle: { color: ink.palette[index] },
          })),
        },
      ],
    },
    waterfall: {
      ...base,
      grid: { left: 36, right: 12, top: 16, bottom: 28 },
      xAxis: { type: "category", data: ["起始", "新增", "流失", "回流", "结余"], ...axisStyle(ink) },
      yAxis: { type: "value", ...axisStyle(ink) },
      series: [
        {
          type: "bar",
          stack: "all",
          itemStyle: { color: "transparent" },
          data: [0, 120, 150, 90, 0],
        },
        {
          type: "bar",
          stack: "all",
          itemStyle: { borderRadius: 4 },
          data: [
            { value: 120, itemStyle: { color: ink.palette[0] } },
            { value: 48, itemStyle: { color: ink.palette[1] } },
            { value: -30, itemStyle: { color: ink.palette[3] } },
            { value: 16, itemStyle: { color: ink.palette[2] } },
            { value: 154, itemStyle: { color: ink.palette[4] } },
          ],
        },
      ],
    },
    river: {
      ...base,
      legend: { bottom: 0, textStyle: { color: ink.muted } },
      singleAxis: { type: "category", data: hours, bottom: 36, axisLabel: { color: ink.muted } },
      series: [
        {
          type: "themeRiver",
          data: hours.flatMap((hour, index) =>
            services.map((name) => [hour, series[name][index], name]),
          ),
          color: ink.palette,
        },
      ],
    },
    graph: {
      ...base,
      series: [
        {
          type: "graph",
          layout: "circular",
          roam: true,
          label: { show: true, color: ink.text, fontSize: 11 },
          lineStyle: { color: ink.muted, opacity: 0.45, curveness: 0.2 },
          data: ["网关", ...services].map((name, index) => ({
            name,
            symbolSize: index === 0 ? 46 : 32,
            itemStyle: { color: ink.palette[index % ink.palette.length] },
          })),
          links: services.map((name) => ({ source: "网关", target: name })),
        },
      ],
    },
    calendar: {
      ...base,
      visualMap: {
        show: false,
        min: 0,
        max: 8,
        inRange: { color: [ink.card, ink.palette[1], ink.palette[0]] },
      },
      calendar: {
        range: "2026-11",
        cellSize: [16, 16],
        itemStyle: { borderWidth: 2, borderColor: ink.card, color: ink.border },
        dayLabel: { color: ink.muted, fontSize: 10 },
        monthLabel: { color: ink.text },
        yearLabel: { show: false },
      },
      series: [
        {
          type: "heatmap",
          coordinateSystem: "calendar",
          data: Array.from({ length: 30 }, (_, index) => [
            `2026-11-${String(index + 1).padStart(2, "0")}`,
            (index * 5 + services.indexOf(service)) % 9,
          ]),
        },
      ],
    },
    parallel: {
      ...base,
      parallelAxis: ["延迟", "错误", "流量", "人数"].map((name, index) => ({
        dim: index,
        name,
        nameTextStyle: { color: ink.muted },
        axisLabel: { color: ink.muted },
      })),
      series: [
        {
          type: "parallel",
          lineStyle: { width: 1.5, opacity: 0.7 },
          data: services.map((name, index) => [
            20 + index * 12,
            series[name][3],
            40 + index * 15,
            incidents[name].reduce((sum, item) => sum + item.users, 0),
          ]),
          color: ink.palette,
        },
      ],
    },
  }
}
