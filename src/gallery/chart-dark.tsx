"use client"

/**
 * 深色霓虹图表。
 *
 * 图表页之前 168 张卡绝大多数是浅底中性色——那是"嵌进真实产品"该有的样子，
 * 但放在画廊里看，一整页下来太平。
 *
 * 这批的思路反着来：深底 + 单一霓虹色 + 发光。
 * 发光不是加个 blur 就完事，要分两层——
 * 底层大面积低透明度做光晕，顶层窄线条做锐利边缘，
 * 只有一层会糊成一片。
 */

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PreviewCard } from "@/gallery/frame"
import { TONES, type ToneName } from "@/gallery/kpi-bold"
import {
  DarkWaterfall,
  DarkFunnel,
  DarkHeatmap,
  DarkSankey,
  DarkCandles,
  DarkTreemap,
} from "@/gallery/chart-dark-advanced"

/* ───── 数据 ───── */
const M = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]

const visit = M.map((month, i) => ({
  month,
  desktop: Math.round(860 + Math.sin(i * 0.62) * 240 + i * 68),
  mobile: Math.round(540 + Math.cos(i * 0.71) * 180 + i * 52),
}))

const channel = M.slice(0, 8).map((month, i) => ({
  month,
  web: Math.round(320 + Math.sin(i * 0.5) * 120 + i * 40),
  ios: Math.round(240 + Math.cos(i * 0.8) * 90 + i * 28),
  android: Math.round(180 + Math.sin(i * 1.1 + 1) * 70 + i * 22),
}))

const share = [
  { name: "Chrome", value: 4820 },
  { name: "Safari", value: 3240 },
  { name: "Edge", value: 1980 },
  { name: "Firefox", value: 1120 },
  { name: "其他", value: 640 },
]

const radarData = [
  { axis: "性能", a: 88 },
  { axis: "可用", a: 72 },
  { axis: "设计", a: 94 },
  { axis: "文档", a: 65 },
  { axis: "生态", a: 81 },
  { axis: "维护", a: 76 },
]

const scatterData = Array.from({ length: 48 }, (_, i) => ({
  x: 20 + i * 1.6 + Math.sin(i * 0.7) * 8,
  y: 30 + i * 1.2 + Math.cos(i * 0.5) * 18 + (i % 5) * 6,
  z: 40 + (i % 7) * 20,
}))

const radialData = [
  { name: "P1", value: 92, fill: "" },
  { name: "P2", value: 74, fill: "" },
  { name: "P3", value: 58, fill: "" },
  { name: "P4", value: 41, fill: "" },
]

const AXIS = { tickLine: false, axisLine: false, tickMargin: 8, fontSize: 10 } as const

/** 深色卡壳：把配色写成容器级的 CSS 变量，ChartContainer 内部会读到 */
function Dark({
  tone,
  children,
  glow = true,
}: {
  tone: ToneName
  children: React.ReactNode
  glow?: boolean
}) {
  const t = TONES[tone]
  return (
    <div
      className="relative h-full w-full overflow-hidden p-3"
      style={
        {
          background: t.bg,
          color: t.text,
          "--chart-1": t.series[0],
          "--chart-2": t.series[1],
          "--chart-3": t.series[2],
          "--chart-4": t.series[3],
          "--chart-5": t.series[4],
          "--border": t.border,
          "--muted-foreground": t.muted,
          "--background": t.bg,
          "--foreground": t.text,
          "--popover": t.surface,
          "--popover-foreground": t.text,
        } as React.CSSProperties
      }
    >
      {/* 背景光晕：给发光一个"底" */}
      {glow && (
        <div
          className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full blur-3xl"
          style={{ background: t.accent, opacity: 0.12 }}
        />
      )}
      <div className="relative h-full">{children}</div>
    </div>
  )
}

const cfg2 = {
  desktop: { label: "桌面端", color: "var(--chart-1)" },
  mobile: { label: "移动端", color: "var(--chart-2)" },
}
const cfg1 = { desktop: { label: "访问量", color: "var(--chart-1)" } }
const cfg3 = {
  web: { label: "Web", color: "var(--chart-1)" },
  ios: { label: "iOS", color: "var(--chart-2)" },
  android: { label: "Android", color: "var(--chart-3)" },
}
const cfgShare = {
  Chrome: { label: "Chrome", color: "var(--chart-1)" },
  Safari: { label: "Safari", color: "var(--chart-2)" },
  Edge: { label: "Edge", color: "var(--chart-3)" },
  Firefox: { label: "Firefox", color: "var(--chart-4)" },
  其他: { label: "其他", color: "var(--chart-5)" },
}

export function ChartDarkSection() {
  return (
    <>
      {/* ═══ 柱状 3 ═══ */}
      <PreviewCard group="深色霓虹" title="霓虹柱状" source="发光柱 + 深紫底 + 网格" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="magenta">
          <ChartContainer config={cfg1} className="h-full w-full">
            <BarChart data={visit} margin={{ top: 10, right: 10, bottom: 4, left: 0 }}>
              <defs>
                <linearGradient id="dn-bar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.25} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.08} />
              <XAxis dataKey="month" {...AXIS} stroke="currentColor" strokeOpacity={0.3} />
              <YAxis {...AXIS} width={36} stroke="currentColor" strokeOpacity={0.3} />
              <ChartTooltip cursor={{ fill: "currentColor", opacity: 0.06 }} content={<ChartTooltipContent />} />
              <Bar
                dataKey="desktop"
                fill="url(#dn-bar)"
                radius={[3, 3, 0, 0]}
                maxBarSize={26}
                style={{ filter: "drop-shadow(0 0 6px var(--chart-1))" }}
              />
            </BarChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="霓虹双柱" source="两色发光并排" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="emerald">
          <ChartContainer config={cfg2} className="h-full w-full">
            <BarChart data={visit} margin={{ top: 10, right: 10, bottom: 4, left: 0 }}>
              <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.08} />
              <XAxis dataKey="month" {...AXIS} stroke="currentColor" strokeOpacity={0.3} />
              <YAxis {...AXIS} width={36} stroke="currentColor" strokeOpacity={0.3} />
              <ChartTooltip cursor={{ fill: "currentColor", opacity: 0.06 }} content={<ChartTooltipContent />} />
              <Bar
                dataKey="desktop"
                fill="var(--chart-1)"
                radius={[2, 2, 0, 0]}
                maxBarSize={14}
                style={{ filter: "drop-shadow(0 0 5px var(--chart-1))" }}
              />
              <Bar
                dataKey="mobile"
                fill="var(--chart-2)"
                radius={[2, 2, 0, 0]}
                maxBarSize={14}
                style={{ filter: "drop-shadow(0 0 5px var(--chart-2))" }}
              />
            </BarChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="霓虹柱线" source="柱（半透明）+ 折线（发光描边）" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="ember">
          <ChartContainer config={cfg2} className="h-full w-full">
            <ComposedChart data={visit} margin={{ top: 10, right: 10, bottom: 4, left: 0 }}>
              <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.08} />
              <XAxis dataKey="month" {...AXIS} stroke="currentColor" strokeOpacity={0.3} />
              <YAxis {...AXIS} width={36} stroke="currentColor" strokeOpacity={0.3} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="desktop" fill="var(--chart-1)" fillOpacity={0.28} radius={[3, 3, 0, 0]} maxBarSize={24} />
              <Line
                type="monotone"
                dataKey="mobile"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={false}
                style={{ filter: "drop-shadow(0 0 6px var(--chart-2))" }}
              />
            </ComposedChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      {/* ═══ 曲线 3 ═══ */}
      <PreviewCard group="深色霓虹" title="霓虹面积" source="发光线 + 双层渐变填充" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="midnight">
          <ChartContainer config={cfg1} className="h-full w-full">
            <AreaChart data={visit} margin={{ top: 10, right: 10, bottom: 4, left: 0 }}>
              <defs>
                <linearGradient id="dn-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.45} />
                  <stop offset="60%" stopColor="var(--chart-1)" stopOpacity={0.08} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.08} />
              <XAxis dataKey="month" {...AXIS} stroke="currentColor" strokeOpacity={0.3} />
              <YAxis {...AXIS} width={36} stroke="currentColor" strokeOpacity={0.3} />
              <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
              <Area
                type="monotone"
                dataKey="desktop"
                stroke="var(--chart-1)"
                strokeWidth={2}
                fill="url(#dn-area)"
                dot={false}
                activeDot={{ r: 4 }}
                style={{ filter: "drop-shadow(0 0 8px var(--chart-1))" }}
              />
            </AreaChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="霓虹双线" source="两条发光细线，无填充" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="magenta">
          <ChartContainer config={cfg2} className="h-full w-full">
            <LineChart data={visit} margin={{ top: 10, right: 10, bottom: 4, left: 0 }}>
              <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.08} />
              <XAxis dataKey="month" {...AXIS} stroke="currentColor" strokeOpacity={0.3} />
              <YAxis {...AXIS} width={36} stroke="currentColor" strokeOpacity={0.3} />
              <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
              <Line
                type="monotone"
                dataKey="desktop"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={false}
                style={{ filter: "drop-shadow(0 0 5px var(--chart-1))" }}
              />
              <Line
                type="monotone"
                dataKey="mobile"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={false}
                style={{ filter: "drop-shadow(0 0 5px var(--chart-2))" }}
              />
            </LineChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="霓虹堆叠面积" source="三层叠加，各自渐变" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="emerald">
          <ChartContainer config={cfg3} className="h-full w-full">
            <AreaChart data={channel} margin={{ top: 10, right: 10, bottom: 4, left: 0 }}>
              <defs>
                {["web", "ios", "android"].map((k, i) => (
                  <linearGradient key={k} id={`dn-sa-${k}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={`var(--chart-${i + 1})`} stopOpacity={0.5} />
                    <stop offset="100%" stopColor={`var(--chart-${i + 1})`} stopOpacity={0.04} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.08} />
              <XAxis dataKey="month" {...AXIS} stroke="currentColor" strokeOpacity={0.3} />
              <YAxis {...AXIS} width={36} stroke="currentColor" strokeOpacity={0.3} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="web" stackId="1" stroke="var(--chart-1)" strokeWidth={1.5} fill="url(#dn-sa-web)" />
              <Area type="monotone" dataKey="ios" stackId="1" stroke="var(--chart-2)" strokeWidth={1.5} fill="url(#dn-sa-ios)" />
              <Area type="monotone" dataKey="android" stackId="1" stroke="var(--chart-3)" strokeWidth={1.5} fill="url(#dn-sa-android)" />
            </AreaChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      {/* ═══ 饼 / 环 3 ═══ */}
      <PreviewCard group="深色霓虹" title="霓虹环形" source="五色发光环 + 中心数值" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="magenta">
          <ChartContainer config={cfgShare} className="h-full w-full">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
              <Pie
                data={share}
                dataKey="value"
                nameKey="name"
                innerRadius="58%"
                outerRadius="82%"
                paddingAngle={3}
                cornerRadius={3}
                strokeWidth={0}
              >
                {share.map((e, i) => (
                  <Cell
                    key={e.name}
                    fill={`var(--chart-${i + 1})`}
                    style={{ filter: `drop-shadow(0 0 6px var(--chart-${i + 1}))` }}
                  />
                ))}
                <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" fontSize="18" fontWeight="700" fill="currentColor">
                  11.8k
                </text>
                <text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="currentColor" fillOpacity={0.5}>
                  总访问
                </text>
              </Pie>
            </PieChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="霓虹径向条" source="多环进度 + 发光端点" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="midnight">
          <ChartContainer config={{}} className="h-full w-full">
            <RadialBarChart data={radialData} innerRadius="24%" outerRadius="92%" startAngle={90} endAngle={-270}>
              <PolarGrid stroke="currentColor" strokeOpacity={0.1} />
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar
                dataKey="value"
                cornerRadius={4}
                background={{ fill: "currentColor", fillOpacity: 0.06 }}
                style={{ filter: "drop-shadow(0 0 5px var(--chart-1))" }}
              >
                {radialData.map((_, i) => (
                  <Cell key={i} fill={`var(--chart-${(i % 5) + 1})`} />
                ))}
              </RadialBar>
            </RadialBarChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="霓虹散点" source="发光点 + 半径即数值" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="ember">
          <ChartContainer config={{}} className="h-full w-full">
            <ScatterChart margin={{ top: 12, right: 12, bottom: 4, left: 0 }}>
              <CartesianGrid stroke="currentColor" strokeOpacity={0.08} />
              <XAxis type="number" dataKey="x" {...AXIS} stroke="currentColor" strokeOpacity={0.3} />
              <YAxis type="number" dataKey="y" {...AXIS} width={36} stroke="currentColor" strokeOpacity={0.3} />
              <ZAxis type="number" dataKey="z" range={[30, 180]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Scatter name="样本" data={scatterData} fill="var(--chart-1)" style={{ filter: "drop-shadow(0 0 5px var(--chart-1))" }} />
            </ScatterChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>

      {/* ═══ 雷达 1 ═══ */}
      <PreviewCard group="深色霓虹" title="霓虹雷达" source="发光六轴多边形" previewClassName="h-80 p-0" fullWidth lockedDark>
        <Dark tone="emerald">
          <ChartContainer config={{}} className="h-full w-full">
            <RadarChart data={radarData} outerRadius="72%">
              <PolarGrid stroke="currentColor" strokeOpacity={0.12} />
              <PolarAngleAxis dataKey="axis" tick={{ fontSize: 10, fill: "currentColor" }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Radar
                dataKey="a"
                stroke="var(--chart-1)"
                fill="var(--chart-1)"
                fillOpacity={0.28}
                strokeWidth={2}
                style={{ filter: "drop-shadow(0 0 6px var(--chart-1))" }}
              />
            </RadarChart>
          </ChartContainer>
        </Dark>
      </PreviewCard>
      {/* ═══ 进阶类型（canvas 手绘，带呼吸/流光/扫描） ═══ */}
      <PreviewCard group="深色霓虹" title="深色瀑布 · 青紫" source="累计变化 + 连接线流光" previewClassName="h-80 p-0" fullWidth lockedDark>
        <div className="h-full p-3" style={{ background: "#0A1620" }}><DarkWaterfall tone="cyanviolet" /></div>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="深色漏斗 · 金黑" source="五级收窄 + 沿漏斗下落的光点" previewClassName="h-80 p-0" fullWidth lockedDark>
        <div className="h-full p-3" style={{ background: "#0F0D08" }}><DarkFunnel tone="gold" /></div>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="深色热力 · 血橙" source="6×16 网格 + 呼吸 + 扫描带" previewClassName="h-80 p-0" fullWidth lockedDark>
        <div className="h-full p-3" style={{ background: "#160A0A" }}><DarkHeatmap tone="blood" /></div>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="深色桑基 · 青紫" source="流带 + 沿贝塞尔移动的光点" previewClassName="h-80 p-0" fullWidth lockedDark>
        <div className="h-full p-3" style={{ background: "#0A1620" }}><DarkSankey tone="cyanviolet" /></div>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="深色烛台 · 金黑" source="涨跌蜡烛 + 最新一根呼吸" previewClassName="h-80 p-0" fullWidth lockedDark>
        <div className="h-full p-3" style={{ background: "#0F0D08" }}><DarkCandles tone="gold" /></div>
      </PreviewCard>

      <PreviewCard group="深色霓虹" title="深色树图 · 血橙" source="slice-and-dice 布局 + 呼吸" previewClassName="h-80 p-0" fullWidth lockedDark>
        <div className="h-full p-3" style={{ background: "#160A0A" }}><DarkTreemap tone="blood" /></div>
      </PreviewCard>
    </>
  )
}
