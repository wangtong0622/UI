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
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { PreviewCard } from "@/gallery/frame"
import { ChartTip, fmt } from "@/components/chart/chart-tip"

/* ───────── 数据 ───────── */
const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]

const visit = MONTHS.map((month, i) => ({
  month,
  desktop: Math.round(860 + Math.sin(i * 0.62) * 240 + i * 68),
  mobile: Math.round(540 + Math.cos(i * 0.71) * 180 + i * 52),
}))

const channel = MONTHS.map((month, i) => ({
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

const ranking = [
  { name: "首页", value: 9820 },
  { name: "文档", value: 7640 },
  { name: "定价", value: 5210 },
  { name: "博客", value: 3980 },
  { name: "关于", value: 2340 },
]

const cfg2 = {
  desktop: { label: "桌面端", color: "var(--chart-1)" },
  mobile: { label: "移动端", color: "var(--chart-2)" },
}

const cfg3 = {
  web: { label: "Web", color: "var(--chart-1)" },
  ios: { label: "iOS", color: "var(--chart-2)" },
  android: { label: "Android", color: "var(--chart-3)" },
}

const cfg1 = { desktop: { label: "访问量", color: "var(--chart-1)" } }

const cfgShare = {
  Chrome: { label: "Chrome", color: "var(--chart-1)" },
  Safari: { label: "Safari", color: "var(--chart-2)" },
  Edge: { label: "Edge", color: "var(--chart-3)" },
  Firefox: { label: "Firefox", color: "var(--chart-4)" },
  其他: { label: "其他", color: "var(--chart-5)" },
}

const Tip1 = makeTip(cfg1)
const Tip2 = makeTip(cfg2)
const Tip3 = makeTip(cfg3)

const TipPie = makeTip({ name: { label: "占比" } })

const PIE_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]

/* 统一视觉规范 ---------------------------------------------------- */
// 动画：700ms + 自定义缓动，不是 Recharts 默认的 1500ms ease
const ANIM = { animationDuration: 700, animationEasing: "ease-out" as const }
// hover 时柱子/区域的高亮配置
const ACTIVE_BAR = { fillOpacity: 1, stroke: "var(--background)", strokeWidth: 1 }
// 圆角跟柱宽成比例：窄柱小圆角，粗柱大圆角，避免"所有东西都 4px"
const barR = (w: number) => Math.min(Math.round(w * 0.16), 9)
// 柱子透明度：未选中 0.92，让 hover 的 1.0 有对比
const BAR_OPACITY = 0.92

/** 生成一个跟着图表 config 走的 tooltip 渲染器 */
function makeTip(cfg: Record<string, { label?: React.ReactNode }>) {
  return function Tip({
    active,
    payload,
    label,
  }: {
    active?: boolean
    payload?: Array<{ dataKey?: string | number; value?: number; color?: string; fill?: string; payload?: Record<string, unknown> }>
    label?: string | number
  }) {
    if (!active || !payload?.length) return null
    const rows = payload
      .filter((p) => p.dataKey !== undefined)
      .map((p) => {
        const key = String(p.dataKey)
        return {
          key,
          label: cfg[key]?.label ?? key,
          value: fmt(p.value),
          color: p.color ?? p.fill,
        }
      })
    // 多系列时补一行总计
    if (rows.length > 1) {
      const sum = payload.reduce((s, p) => s + (typeof p.value === "number" ? p.value : 0), 0)
      rows.push({ key: "__sum", label: "合计", value: fmt(sum), color: undefined as unknown as string })
    }
    return <ChartTip title={label} rows={rows} />
  }
}

const AXIS = {
  tickLine: false,
  axisLine: false,
  tickMargin: 8,
  fontSize: 11,
} as const

/** 常规坐标轴 */
const xAxis = <XAxis dataKey="month" {...AXIS} dy={4} />
const yAxis = <YAxis {...AXIS} width={40} />

export function ModernChartSection() {
  return (
    <>
{/* ══════ 柱状 6 个 ══════ */}
      <PreviewCard group="现代 · Recharts 极简" title="柱状 · 圆角单色" source="Recharts · radius + 单色" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg1} className="h-full w-full">
          <BarChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
            {xAxis}
            {yAxis}
            <ChartTooltip cursor={{ fill: "currentColor", opacity: 0.05 }} content={<Tip1 />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={[barR(36), barR(36), 0, 0]} maxBarSize={36} fillOpacity={BAR_OPACITY} activeBar={ACTIVE_BAR} />
          </BarChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="柱状 · 双系列对比" source="Recharts · 并排 + 共用 tooltip" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg2} className="h-full w-full">
          <BarChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
            {xAxis}
            {yAxis}
            <ChartLegend content={<ChartLegendContent />} />
            <ChartTooltip cursor={{ fill: "currentColor", opacity: 0.05 }} content={<Tip2 />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={[barR(22), barR(22), 0, 0]} maxBarSize={22} fillOpacity={BAR_OPACITY} activeBar={ACTIVE_BAR} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={[barR(22), barR(22), 0, 0]} maxBarSize={22} fillOpacity={BAR_OPACITY} activeBar={ACTIVE_BAR} />
          </BarChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="柱状 · 堆叠" source="Recharts · stackId" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg3} className="h-full w-full">
          <BarChart data={channel} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
            {xAxis}
            {yAxis}
            <ChartLegend content={<ChartLegendContent />} />
            <ChartTooltip content={<Tip3 />} />
            <Bar dataKey="web" stackId="a" fill="var(--color-web)" radius={[0, 0, 0, 0]} maxBarSize={34} fillOpacity={BAR_OPACITY} />
            <Bar dataKey="ios" stackId="a" fill="var(--color-ios)" maxBarSize={34} />
            <Bar dataKey="android" stackId="a" fill="var(--color-android)" radius={[4, 4, 0, 0]} maxBarSize={34} />
          </BarChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="柱状 · 横向榜单" source="Recharts · layout=vertical" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={{ value: { label: "访问量", color: "var(--chart-1)" } }} className="h-full w-full">
          <BarChart data={ranking} {...ANIM} layout="vertical" margin={{ top: 4, right: 16, bottom: 4, left: 8 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" opacity={0.3} />
            <XAxis type="number" {...AXIS} hide />
            <YAxis type="category" dataKey="name" {...AXIS} width={48} />
            <ChartTooltip cursor={{ fill: "currentColor", opacity: 0.05 }} content={<Tip1 />} />
            <Bar dataKey="value" fill="var(--color-value)" radius={[0, barR(18), barR(18), 0]} maxBarSize={18} fillOpacity={BAR_OPACITY} activeBar={ACTIVE_BAR} />
          </BarChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="柱状 · 柔和渐变" source="Recharts · linearGradient fill" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg1} className="h-full w-full">
          <BarChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="barSoft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-desktop)" stopOpacity={0.95} />
                <stop offset="100%" stopColor="var(--color-desktop)" stopOpacity={0.25} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.25} />
            {xAxis}
            {yAxis}
            <ChartTooltip cursor={{ fill: "currentColor", opacity: 0.05 }} content={<Tip1 />} />
            <Bar dataKey="desktop" fill="url(#barSoft)" radius={[barR(32), barR(32), 0, 0]} maxBarSize={32} fillOpacity={BAR_OPACITY} activeBar={ACTIVE_BAR} />
          </BarChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="柱状 · 柱线组合" source="ComposedChart · Bar + Line 双轴" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg2} className="h-full w-full">
          <ComposedChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
            {xAxis}
            {yAxis}
            <ChartLegend content={<ChartLegendContent />} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" fillOpacity={0.42} radius={[barR(30), barR(30), 0, 0]} maxBarSize={30} />
            <Line type="monotone" dataKey="mobile" stroke="var(--color-mobile)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          </ComposedChart>
        </ChartContainer>
      </PreviewCard>

      {/* ══════ 曲线 6 个 ══════ */}
      <PreviewCard group="现代 · Recharts 极简" title="曲线 · 平滑面积" source="AreaChart · monotone" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg1} className="h-full w-full">
          <AreaChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="areaSoft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-desktop)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--color-desktop)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.25} />
            {xAxis}
            {yAxis}
            <ChartTooltip cursor={{ stroke: "currentColor", strokeOpacity: 0.2, strokeDasharray: "3 3" }} content={<Tip1 />} />
            <Area
              type="monotone"
              dataKey="desktop"
              stroke="var(--color-desktop)"
              strokeWidth={2}
              fill="url(#areaSoft)"
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2 }}
            />
          </AreaChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="曲线 · 双线对比" source="LineChart · 无填充细线" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg2} className="h-full w-full">
          <LineChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.25} />
            {xAxis}
            {yAxis}
            <ChartLegend content={<ChartLegendContent />} />
            <ChartTooltip cursor={{ stroke: "currentColor", strokeOpacity: 0.2, strokeDasharray: "3 3" }} content={<Tip2 />} />
            <Line type="monotone" dataKey="desktop" stroke="var(--color-desktop)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            <Line type="monotone" dataKey="mobile" stroke="var(--color-mobile)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          </LineChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="曲线 · 堆叠面积" source="AreaChart · stackId" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg3} className="h-full w-full">
          <AreaChart data={channel} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <defs>
              {(["web", "ios", "android"] as const).map((k) => (
                <linearGradient key={k} id={`sa-${k}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={`var(--color-${k})`} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={`var(--color-${k})`} stopOpacity={0.06} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.25} />
            {xAxis}
            {yAxis}
            <ChartLegend content={<ChartLegendContent />} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area type="monotone" dataKey="web" stackId="1" stroke="var(--color-web)" strokeWidth={1.5} fill="url(#sa-web)" />
            <Area type="monotone" dataKey="ios" stackId="1" stroke="var(--color-ios)" strokeWidth={1.5} fill="url(#sa-ios)" />
            <Area type="monotone" dataKey="android" stackId="1" stroke="var(--color-android)" strokeWidth={1.5} fill="url(#sa-android)" />
          </AreaChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="曲线 · 阶梯" source="LineChart · type=step" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg1} className="h-full w-full">
          <LineChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.25} />
            {xAxis}
            {yAxis}
            <ChartTooltip cursor={{ stroke: "currentColor", strokeOpacity: 0.2, strokeDasharray: "3 3" }} content={<Tip1 />} />
            <Line type="step" dataKey="desktop" stroke="var(--color-desktop)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          </LineChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="曲线 · 标记关键点" source="LineChart · dot 只标峰值" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg1} className="h-full w-full">
          <LineChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.25} />
            {xAxis}
            {yAxis}
            <ChartTooltip cursor={{ stroke: "currentColor", strokeOpacity: 0.2, strokeDasharray: "3 3" }} content={<Tip1 />} />
            <Line
              type="monotone"
              dataKey="desktop"
              stroke="var(--color-desktop)"
              strokeWidth={2}
              dot={{ r: 3, strokeWidth: 1.5, fill: "var(--background)" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="曲线 · 虚线参考" source="LineChart · 实测 vs 预测" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfg2} className="h-full w-full">
          <LineChart data={visit} {...ANIM} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.25} />
            {xAxis}
            {yAxis}
            <ChartLegend content={<ChartLegendContent />} />
            <ChartTooltip cursor={{ stroke: "currentColor", strokeOpacity: 0.2, strokeDasharray: "3 3" }} content={<Tip2 />} />
            <Line type="monotone" dataKey="desktop" stroke="var(--color-desktop)" strokeWidth={2} dot={false} />
            <Line
              type="monotone"
              dataKey="mobile"
              stroke="var(--color-mobile)"
              strokeWidth={1.5}
              strokeDasharray="5 4"
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </PreviewCard>

      {/* ══════ 饼图 6 个 ══════ */}
      <PreviewCard group="现代 · Recharts 极简" title="饼图 · 圆角环形" source="PieChart · cornerRadius + 间隔" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfgShare} className="h-full w-full">
          <PieChart>
            <ChartTooltip content={<TipPie />} />
            <Pie
              data={share}
              dataKey="value"
              nameKey="name"
              innerRadius="58%"
              outerRadius="82%"
              paddingAngle={2}
              cornerRadius={4}
              strokeWidth={0}
            >
              {share.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="饼图 · 中心数值" source="PieChart · Label 居中" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfgShare} className="h-full w-full">
          <PieChart>
            <ChartTooltip content={<TipPie />} />
            <Pie data={share} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="86%" paddingAngle={3} strokeWidth={0}>
              {share.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
              <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-xl font-semibold">
                11.8k
              </text>
              <text x="50%" y="57%" textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-[11px]">
                总访问
              </text>
            </Pie>
          </PieChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="饼图 · 半环仪表" source="PieChart · startAngle 180" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfgShare} className="h-full w-full">
          <PieChart>
            <ChartTooltip content={<TipPie />} />
            <Pie
              data={share}
              dataKey="value"
              nameKey="name"
              startAngle={180}
              endAngle={0}
              innerRadius="62%"
              outerRadius="88%"
              paddingAngle={2}
              strokeWidth={0}
              cy="72%"
            >
              {share.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="饼图 · 细环" source="PieChart · innerRadius 76%" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfgShare} className="h-full w-full">
          <PieChart>
            <ChartTooltip content={<TipPie />} />
            <Pie
              data={share}
              dataKey="value"
              nameKey="name"
              innerRadius="76%"
              outerRadius="88%"
              paddingAngle={1.5}
              cornerRadius={3}
              strokeWidth={0}
            >
              {share.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="饼图 · 双环嵌套" source="两个 Pie 叠放" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfgShare} className="h-full w-full">
          <PieChart>
            <ChartTooltip content={<TipPie />} />
            <Pie data={share} dataKey="value" nameKey="name" innerRadius="26%" outerRadius="44%" paddingAngle={1} strokeWidth={0}>
              {share.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} opacity={0.45} />
              ))}
            </Pie>
            <Pie data={share} dataKey="value" nameKey="name" innerRadius="52%" outerRadius="74%" paddingAngle={2} cornerRadius={3} strokeWidth={0}>
              {share.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </PreviewCard>

      <PreviewCard group="现代 · Recharts 极简" title="饼图 · 径向条形" source="RadialBarChart · 多环进度" previewClassName="h-72 p-4" fullWidth>
        <ChartContainer config={cfgShare} className="h-full w-full">
          <RadialBarChart data={share} innerRadius="24%" outerRadius="96%" startAngle={90} endAngle={-270}>
            <PolarGrid strokeOpacity={0.15} />
            <PolarAngleAxis type="number" domain={[0, 5000]} tick={false} />
            <RadialBar dataKey="value" cornerRadius={6} background={{ fill: "currentColor", fillOpacity: 0.06 }}>
              {share.map((entry, i) => (
                <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </RadialBar>
            <ChartTooltip content={<TipPie />} />
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </RadialBarChart>
        </ChartContainer>
      </PreviewCard>
    </>
  )
}
