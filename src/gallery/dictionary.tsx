import { useMemo, useState, type ReactNode } from "react"
import { harvestByKind, HarvestFrame } from "@/gallery/harvest-stage"
import type { EChartsCoreOption } from "echarts"
import {
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ReferenceLine,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  CandleChart,
  EChart,
  axisStyle,
  tooltip,
  useInk,
  type Ink,
} from "@/charts/host"
import { ExtraForBand } from "@/gallery/chart-more"
import { PreviewCard } from "@/gallery/frame"

const months = [
  { month: "一月", visit: 186, sign: 80 },
  { month: "二月", visit: 305, sign: 200 },
  { month: "三月", visit: 237, sign: 120 },
  { month: "四月", visit: 273, sign: 190 },
  { month: "五月", visit: 209, sign: 130 },
  { month: "六月", visit: 314, sign: 240 },
]
const ranks = [
  { name: "设计", value: 82 },
  { name: "工程", value: 64 },
  { name: "数据", value: 51 },
  { name: "销售", value: 37 },
]
const diverge = [
  { name: "华东", value: 42 },
  { name: "华北", value: 18 },
  { name: "华南", value: -12 },
  { name: "西南", value: -27 },
  { name: "西北", value: 9 },
]
const share = [
  { name: "直接", value: 42, fill: "var(--chart-1)" },
  { name: "搜索", value: 28, fill: "var(--chart-2)" },
  { name: "推荐", value: 18, fill: "var(--chart-3)" },
  { name: "邮件", value: 12, fill: "var(--chart-4)" },
]
const radar = [
  { axis: "表达", score: 86 },
  { axis: "结构", score: 72 },
  { axis: "速度", score: 64 },
  { axis: "准确", score: 91 },
  { axis: "协作", score: 70 },
]
const scatter = [
  { x: 12, y: 28 },
  { x: 18, y: 36 },
  { x: 24, y: 31 },
  { x: 30, y: 48 },
  { x: 38, y: 44 },
  { x: 46, y: 62 },
  { x: 52, y: 58 },
  { x: 61, y: 71 },
]
const histogram = [4, 9, 18, 31, 44, 52, 47, 33, 19, 11, 6].map(
  (count, index) => ({ bin: `${10 + index * 5}`, count }),
)

const trendConfig = {
  visit: { label: "访问", color: "var(--chart-1)" },
  sign: { label: "注册", color: "var(--chart-3)" },
} satisfies ChartConfig
const barConfig = {
  value: { label: "人数", color: "var(--chart-2)" },
  count: { label: "频数", color: "var(--chart-1)" },
} satisfies ChartConfig
const radarConfig = {
  score: { label: "得分", color: "var(--chart-1)" },
} satisfies ChartConfig
const scatterConfig = {
  y: { label: "转化", color: "var(--chart-2)" },
} satisfies ChartConfig

const axis = { tickLine: false, axisLine: false, tickMargin: 8 } as const

const groups = [
  { id: "compare", name: "比较类", tone: "bg-sky-700", hint: "高低、排名、多维、正负" },
  { id: "trend", name: "趋势类", tone: "bg-emerald-700", hint: "时间、累计、密度、股价" },
  { id: "spread", name: "分布类", tone: "bg-violet-700", hint: "频数、四分位、密度、相关" },
  { id: "part", name: "构成类", tone: "bg-amber-700", hint: "占比、层级、拆解" },
  { id: "flow", name: "流程类", tone: "bg-rose-700", hint: "流量、筛选、步骤、关系" },
] as const

function Band({
  name,
  tone,
  hint,
  children,
}: {
  name: string
  tone: string
  hint: string
  children: ReactNode
}) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card/40">
      <div className="grid md:grid-cols-[4.5rem_1fr]">
        <div className={`${tone} flex items-center justify-center px-2 py-4 text-white md:py-0`}>
          <span className="text-sm font-medium tracking-widest md:[writing-mode:vertical-rl]">
            {name}
          </span>
        </div>
        <div className="p-4">
          <p className="mb-3 text-xs text-muted-foreground">{hint}</p>
          <div className="grid gap-4 md:grid-cols-2">{children}</div>
        </div>
      </div>
    </div>
  )
}

function Violin({ ink }: { ink: Ink }) {
  const groups = [
    { name: "设计", values: [62, 68, 71, 74, 76, 78, 81, 84, 88] },
    { name: "工程", values: [48, 55, 60, 66, 70, 74, 79, 86, 92] },
    { name: "数据", values: [58, 63, 67, 69, 71, 73, 76, 80] },
    { name: "销售", values: [40, 49, 57, 64, 70, 77, 84, 91, 96] },
  ]
  const width = 640
  const height = 240
  const pad = 28
  const all = groups.flatMap((group) => group.values)
  const min = Math.min(...all) - 4
  const max = Math.max(...all) + 4
  const yOf = (value: number) =>
    pad + ((max - value) / (max - min)) * (height - pad * 2)

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-64 w-full">
      {groups.map((group, index) => {
        const center = 80 + index * 150
        const samples = density(group.values)
        const left = samples
          .map((sample, point) => {
            const y = yOf(sample.y)
            const x = center - sample.d * 42
            return `${point === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`
          })
          .join(" ")
        const right = [...samples]
          .reverse()
          .map((sample) => {
            const y = yOf(sample.y)
            const x = center + sample.d * 42
            return `L${x.toFixed(1)} ${y.toFixed(1)}`
          })
          .join(" ")
        return (
          <g key={group.name}>
            <path
              d={`${left} ${right} Z`}
              fill={ink.palette[index % ink.palette.length]}
              fillOpacity={0.35}
              stroke={ink.palette[index % ink.palette.length]}
              strokeWidth={1.5}
            />
            <text
              x={center}
              y={height - 8}
              textAnchor="middle"
              fill={ink.muted}
              fontSize={11}
            >
              {group.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function density(values: number[]) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const bandwidth = (max - min) / 5 || 1
  const steps = 32
  const rows = Array.from({ length: steps }, (_, index) => {
    const y = min + ((max - min) * index) / (steps - 1)
    const weight = values.reduce((sum, value) => {
      const z = (y - value) / bandwidth
      return sum + Math.exp(-0.5 * z * z)
    }, 0)
    return { y, d: weight }
  })
  const peak = Math.max(...rows.map((row) => row.d)) || 1
  return rows.map((row) => ({ ...row, d: row.d / peak }))
}

const flowNodes: Node[] = [
  { id: "a", position: { x: 0, y: 70 }, data: { label: "提交" } },
  { id: "b", position: { x: 180, y: 70 }, data: { label: "审核" } },
  { id: "c", position: { x: 380, y: 10 }, data: { label: "通过" } },
  { id: "d", position: { x: 380, y: 130 }, data: { label: "退回" } },
  { id: "e", position: { x: 560, y: 10 }, data: { label: "完成" } },
]
const flowEdges: Edge[] = [
  { id: "ab", source: "a", target: "b" },
  { id: "bc", source: "b", target: "c" },
  { id: "bd", source: "b", target: "d" },
  { id: "ce", source: "c", target: "e" },
  { id: "db", source: "d", target: "b", label: "修改后再审" },
]
const treeNodes: Node[] = [
  { id: "root", position: { x: 0, y: 90 }, data: { label: "收入 1280" } },
  { id: "product", position: { x: 200, y: 24 }, data: { label: "产品 820" } },
  { id: "service", position: { x: 200, y: 160 }, data: { label: "服务 460" } },
  { id: "sub", position: { x: 420, y: 0 }, data: { label: "订阅 540" } },
  { id: "once", position: { x: 420, y: 70 }, data: { label: "一次性 280" } },
  { id: "impl", position: { x: 420, y: 140 }, data: { label: "实施 300" } },
  { id: "train", position: { x: 420, y: 210 }, data: { label: "培训 160" } },
]
const treeEdges: Edge[] = [
  ["root", "product"],
  ["root", "service"],
  ["product", "sub"],
  ["product", "once"],
  ["service", "impl"],
  ["service", "train"],
].map(([source, target]) => ({ id: `${source}-${target}`, source, target }))

const nodeStyle = {
  border: "1px solid var(--border)",
  borderRadius: 12,
  background: "var(--card)",
  color: "var(--foreground)",
  fontSize: 12,
  boxShadow: "none",
  width: 120,
}

export function DictionarySection() {
  const ink = useInk()
  const special = useMemo(() => (ink ? buildSpecial(ink) : null), [ink])
  const bands = ["比较类", "趋势类", "分布类", "构成类", "流程类"] as const
  const chartExtras = harvestByKind("data")
  const [band, setBand] = useState<string>("比较类")

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {bands.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setBand(name)}
            className={`rounded-full border px-3 py-1 text-sm ${band === name ? "bg-foreground text-background" : "bg-card"}`}
          >
            {name}
          </button>
        ))}
        {chartExtras.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setBand(item.id)}
            className={`rounded-full border px-3 py-1 text-sm ${band === item.id ? "bg-foreground text-background" : "bg-card"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="charts-tinted flex flex-col gap-4">
        {chartExtras.some((item) => item.id === band) ? <HarvestFrame id={band} /> : null}
        {band === "比较类" && <Band name="比较类" tone="bg-sky-700" hint="柱状、条形、雷达、分向条形">
          <PreviewCard title="柱状图" source="shadcn Chart">
            <ChartContainer config={barConfig} className="aspect-[16/10]">
              <BarChart data={ranks}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" {...axis} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="var(--color-value)" radius={6} />
              </BarChart>
            </ChartContainer>
          </PreviewCard>
          <PreviewCard title="条形图" source="shadcn Chart">
            <ChartContainer config={barConfig} className="aspect-[16/10]">
              <BarChart data={ranks} layout="vertical">
                <CartesianGrid horizontal={false} />
                <XAxis type="number" {...axis} />
                <YAxis type="category" dataKey="name" width={48} {...axis} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="var(--color-value)" radius={6} />
              </BarChart>
            </ChartContainer>
          </PreviewCard>
          <PreviewCard title="雷达图" source="shadcn Chart">
            <ChartContainer config={radarConfig} className="aspect-[16/10]">
              <RadarChart data={radar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="axis" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Radar
                  dataKey="score"
                  fill="var(--color-score)"
                  fillOpacity={0.35}
                  stroke="var(--color-score)"
                />
              </RadarChart>
            </ChartContainer>
          </PreviewCard>
          <PreviewCard title="分向条形图" source="shadcn Chart">
            <ChartContainer config={barConfig} className="aspect-[16/10]">
              <BarChart data={diverge} layout="vertical">
                <CartesianGrid horizontal={false} />
                <XAxis type="number" {...axis} />
                <YAxis type="category" dataKey="name" width={48} {...axis} />
                <ReferenceLine x={0} stroke="var(--border)" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" radius={6}>
                  {diverge.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.value >= 0 ? "var(--chart-1)" : "var(--chart-4)"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </PreviewCard>
        </Band>}

        {band === "趋势类" && <Band name="趋势类" tone="bg-emerald-700" hint="折线、面积、热力、股价">
          <PreviewCard title="折线图" source="shadcn Chart">
            <ChartContainer config={trendConfig} className="aspect-[16/10]">
              <LineChart data={months}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" {...axis} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="visit" stroke="var(--color-visit)" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="sign" stroke="var(--color-sign)" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ChartContainer>
          </PreviewCard>
          <PreviewCard title="面积图" source="shadcn Chart">
            <ChartContainer config={trendConfig} className="aspect-[16/10]">
              <AreaChart data={months}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" {...axis} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="visit" stroke="var(--color-visit)" fill="var(--color-visit)" fillOpacity={0.16} strokeWidth={1.5} />
              </AreaChart>
            </ChartContainer>
          </PreviewCard>
          <PreviewCard title="热力图" source="ECharts">
            {special ? <EChart option={special.heatmap} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard title="股价图" source="Lightweight Charts">
            {ink ? <CandleChart ink={ink} /> : <div className="h-64" />}
          </PreviewCard>
        </Band>}

        {band === "分布类" && <Band name="分布类" tone="bg-violet-700" hint="直方、箱线、小提琴、散点">
          <PreviewCard title="直方图" source="shadcn Chart · 先分箱">
            <ChartContainer config={barConfig} className="aspect-[16/10]">
              <BarChart data={histogram} barCategoryGap={1}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="bin" {...axis} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </PreviewCard>
          <PreviewCard title="箱线图" source="ECharts">
            {special ? <EChart option={special.box} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard title="小提琴图" source="核密度面积">
            {ink ? <Violin ink={ink} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard title="散点图" source="shadcn Chart">
            <ChartContainer config={scatterConfig} className="aspect-[16/10]">
              <ScatterChart>
                <CartesianGrid />
                <XAxis type="number" dataKey="x" {...axis} />
                <YAxis type="number" dataKey="y" {...axis} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Scatter data={scatter} fill="var(--color-y)" />
              </ScatterChart>
            </ChartContainer>
          </PreviewCard>
        </Band>}

        {band === "构成类" && <Band name="构成类" tone="bg-amber-700" hint="饼、树状、旭日、分解树">
          <PreviewCard title="饼图" source="shadcn Chart">
            <ChartContainer config={barConfig} className="aspect-[16/10]">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                <Pie data={share} dataKey="value" nameKey="name" innerRadius={48} strokeWidth={2}>
                  {share.map((item) => (
                    <Cell key={item.name} fill={item.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </PreviewCard>
          <PreviewCard title="树状图" source="ECharts">
            {special ? <EChart option={special.treemap} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard title="旭日图" source="ECharts">
            {special ? <EChart option={special.sunburst} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard title="分解树" source="xyflow">
            <div className="relative h-64 w-full">
              <ReactFlow className="h-full w-full"
                nodes={treeNodes.map((node) => ({ ...node, style: nodeStyle }))}
                edges={treeEdges}
                fitView
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable={false}
                proOptions={{ hideAttribution: true }}
              >
                <Background gap={18} color="var(--border)" />
              </ReactFlow>
            </div>
          </PreviewCard>
        </Band>}

        {band === "流程类" && <Band name="流程类" tone="bg-rose-700" hint="桑基、漏斗、流程、和弦">
          <PreviewCard title="桑基图" source="ECharts">
            {special ? <EChart option={special.sankey} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard title="漏斗图" source="ECharts">
            {special ? <EChart option={special.funnel} /> : <div className="h-64" />}
          </PreviewCard>
          <PreviewCard title="流程图" source="xyflow">
            <div className="relative h-64 w-full">
              <ReactFlow className="h-full w-full"
                nodes={flowNodes.map((node) => ({ ...node, style: nodeStyle }))}
                edges={flowEdges}
                fitView
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable={false}
                proOptions={{ hideAttribution: true }}
              >
                <Background gap={18} color="var(--border)" />
                <Controls showInteractive={false} />
              </ReactFlow>
            </div>
          </PreviewCard>
          <PreviewCard title="和弦图" source="ECharts">
            {special ? <EChart option={special.chord} /> : <div className="h-64" />}
          </PreviewCard>
        </Band>}
      </div>
      <ExtraForBand band={band} />
      <p className="text-xs text-muted-foreground">
        分类色带只是词典的目录，不是图表本身。{groups.map((group) => group.name).join("、")}
        原来各四张还在，下面再加两张能点的。
      </p>
    </>
  )
}

function buildSpecial(ink: Ink) {
  const base = {
    backgroundColor: "transparent",
    animationDuration: 500,
    textStyle: { fontFamily: "Geist Variable, sans-serif", color: ink.muted },
    tooltip: tooltip(ink),
  }
  const days = ["周一", "周二", "周三", "周四", "周五"]
  const hours = ["9", "11", "13", "15", "17", "19"]
  const heat = days.flatMap((_, day) =>
    hours.map((_, hour) => [hour, day, Math.round(20 + ((day * 3 + hour * 5) % 17) * 4)]),
  )
  const names = ["设计", "工程", "数据", "销售"]

  return {
    heatmap: {
      ...base,
      grid: { left: 48, right: 16, top: 12, bottom: 28 },
      xAxis: { type: "category", data: hours, ...axisStyle(ink), splitLine: { show: false } },
      yAxis: { type: "category", data: days, ...axisStyle(ink), splitLine: { show: false } },
      visualMap: {
        show: false,
        min: 20,
        max: 90,
        inRange: { color: [ink.card, ink.palette[1], ink.palette[0]] },
      },
      series: [
        {
          type: "heatmap",
          data: heat,
          itemStyle: { borderRadius: 3, borderWidth: 2, borderColor: ink.card },
        },
      ],
    },
    box: {
      ...base,
      grid: { left: 36, right: 12, top: 16, bottom: 28 },
      xAxis: { type: "category", data: names, ...axisStyle(ink) },
      yAxis: { type: "value", ...axisStyle(ink) },
      series: [
        {
          type: "boxplot",
          data: [
            [48, 62, 74, 84, 96],
            [40, 58, 70, 82, 98],
            [55, 64, 71, 78, 90],
            [36, 52, 67, 81, 99],
          ],
          itemStyle: {
            color: ink.palette[0],
            borderColor: ink.palette[2],
            borderWidth: 1.5,
          },
        },
      ],
    },
    treemap: {
      ...base,
      series: [
        {
          type: "treemap",
          roam: false,
          breadcrumb: { show: false },
          nodeClick: false,
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          itemStyle: { gapWidth: 3, borderColor: ink.card },
          label: { color: "#fff", fontSize: 12 },
          data: [
            {
              name: "产品",
              itemStyle: { color: ink.palette[0] },
              children: [
                { name: "订阅 540", value: 540 },
                { name: "一次性 280", value: 280 },
              ],
            },
            {
              name: "服务",
              itemStyle: { color: ink.palette[1] },
              children: [
                { name: "实施 300", value: 300 },
                { name: "培训 160", value: 160 },
              ],
            },
          ],
        },
      ],
    },
    sunburst: {
      ...base,
      series: [
        {
          type: "sunburst",
          radius: [28, "92%"],
          sort: undefined,
          label: { fontSize: 10, color: ink.text },
          itemStyle: { borderWidth: 2, borderColor: ink.card },
          data: [
            {
              name: "产品",
              itemStyle: { color: ink.palette[0] },
              children: [
                { name: "订阅", value: 54, itemStyle: { color: ink.palette[1] } },
                { name: "一次性", value: 28, itemStyle: { color: ink.palette[2] } },
              ],
            },
            {
              name: "服务",
              itemStyle: { color: ink.palette[3] },
              children: [
                { name: "实施", value: 30, itemStyle: { color: ink.palette[4] } },
                { name: "培训", value: 16, itemStyle: { color: ink.palette[2] } },
              ],
            },
          ],
        },
      ],
    },
    sankey: {
      ...base,
      series: [
        {
          type: "sankey",
          left: 8,
          right: 72,
          top: 8,
          bottom: 8,
          nodeWidth: 12,
          nodeGap: 14,
          draggable: false,
          label: { color: ink.text, fontSize: 11 },
          lineStyle: { color: "gradient", curveness: 0.5, opacity: 0.35 },
          itemStyle: { borderWidth: 0 },
          data: [
            { name: "访问" },
            { name: "注册" },
            { name: "试用" },
            { name: "付费" },
            { name: "流失" },
          ].map((node, index) => ({
            ...node,
            itemStyle: { color: ink.palette[index % ink.palette.length] },
          })),
          links: [
            { source: "访问", target: "注册", value: 80 },
            { source: "访问", target: "流失", value: 40 },
            { source: "注册", target: "试用", value: 52 },
            { source: "注册", target: "流失", value: 28 },
            { source: "试用", target: "付费", value: 24 },
            { source: "试用", target: "流失", value: 28 },
          ],
        },
      ],
    },
    funnel: {
      ...base,
      series: [
        {
          type: "funnel",
          left: "8%",
          width: "76%",
          top: 8,
          bottom: 8,
          minSize: "18%",
          gap: 4,
          sort: "descending",
          label: { color: ink.text, fontSize: 12, formatter: "{b}  {c}" },
          itemStyle: { borderWidth: 0 },
          data: [
            { name: "访问", value: 1200 },
            { name: "注册", value: 640 },
            { name: "试用", value: 280 },
            { name: "付费", value: 96 },
          ].map((item, index) => ({
            ...item,
            itemStyle: { color: ink.palette[index % ink.palette.length] },
          })),
        },
      ],
    },
    chord: {
      ...base,
      series: [
        {
          type: "chord",
          padAngle: 3,
          center: ["50%", "52%"],
          radius: ["38%", "72%"],
          label: { color: ink.text, fontSize: 11 },
          lineStyle: { opacity: 0.45 },
          itemStyle: { borderWidth: 1, borderColor: ink.card },
          data: names.map((name, index) => ({
            name,
            itemStyle: { color: ink.palette[index] },
          })),
          links: [
            { source: "设计", target: "工程", value: 18 },
            { source: "设计", target: "数据", value: 9 },
            { source: "工程", target: "数据", value: 14 },
            { source: "工程", target: "销售", value: 7 },
            { source: "数据", target: "销售", value: 11 },
            { source: "设计", target: "销售", value: 5 },
          ],
        },
      ],
    },
  } satisfies Record<string, EChartsCoreOption>
}
