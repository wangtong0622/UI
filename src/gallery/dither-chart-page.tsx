import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
} from "@/components/dither-kit"
import { PreviewCard } from "@/gallery/frame"

/* ───────── 数据 ───────── */
const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]

const twoSeries = MONTHS.map((month, i) => ({
  month,
  desktop: Math.round(120 + Math.sin(i * 0.7) * 60 + i * 12 + (i % 3) * 18),
  mobile: Math.round(80 + Math.cos(i * 0.9) * 45 + i * 9 + (i % 4) * 12),
}))

const threeSeries = MONTHS.map((month, i) => ({
  month,
  web: Math.round(90 + Math.sin(i * 0.6) * 40 + i * 8),
  ios: Math.round(60 + Math.cos(i * 0.8) * 30 + i * 6),
  android: Math.round(45 + Math.sin(i * 1.1 + 1) * 25 + i * 5),
}))

const dense = Array.from({ length: 40 }, (_, i) => ({
  day: `${i + 1}`,
  v: Math.round(40 + Math.sin(i * 0.45) * 28 + Math.cos(i * 0.17) * 16 + (i % 5) * 6),
}))

const browsers = [
  { browser: "Chrome", visitors: 4820 },
  { browser: "Safari", visitors: 3240 },
  { browser: "Edge", visitors: 1980 },
  { browser: "Firefox", visitors: 1120 },
  { browser: "其他", visitors: 640 },
]

const sixSlices = [
  { browser: "Chrome", visitors: 4820 },
  { browser: "Safari", visitors: 3240 },
  { browser: "Edge", visitors: 1980 },
  { browser: "Firefox", visitors: 1120 },
  { browser: "Opera", visitors: 520 },
  { browser: "其他", visitors: 640 },
]

const cfg2 = {
  desktop: { label: "桌面端", color: "blue" },
  mobile: { label: "移动端", color: "purple" },
} as const

const cfg3 = {
  web: { label: "Web", color: "green" },
  ios: { label: "iOS", color: "blue" },
  android: { label: "Android", color: "pink" },
} as const

const cfgDense = { v: { label: "访问量", color: "green" } } as const

const cfgPie = {
  Chrome: { label: "Chrome", color: "blue" },
  Safari: { label: "Safari", color: "green" },
  Edge: { label: "Edge", color: "purple" },
  Firefox: { label: "Firefox", color: "orange" },
  其他: { label: "其他", color: "grey" },
} as const

const cfgPie6 = {
  Chrome: { label: "Chrome", color: "blue" },
  Safari: { label: "Safari", color: "green" },
  Edge: { label: "Edge", color: "purple" },
  Firefox: { label: "Firefox", color: "orange" },
  Opera: { label: "Opera", color: "pink" },
  其他: { label: "其他", color: "red" },
} as const

const BOX = "h-72 w-full"

export function DitherChartSection() {
  return (
    <>
{/* ══════ 柱状 10 个 ══════ */}
      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 渐变柱" source="Dither Kit · gradient" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Bar dataKey="desktop" variant="gradient" />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 双系列分组" source="Dither Kit · 两组并列" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Bar dataKey="desktop" variant="gradient" />
            <Bar dataKey="mobile" variant="hatched" />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 堆叠" source="Dither Kit · stackType=stacked" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={twoSeries} config={cfg2} stackType="stacked">
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Bar dataKey="desktop" variant="gradient" />
            <Bar dataKey="mobile" variant="dotted" />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 点阵填充" source="Dither Kit · variant=dotted" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={twoSeries} config={cfg3}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Bar dataKey="web" variant="dotted" />
            <Bar dataKey="ios" variant="hatched" />
            <Bar dataKey="android" variant="gradient" />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 斜线填充" source="Dither Kit · variant=hatched" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip labelKey="month" />
            <Bar dataKey="desktop" variant="hatched" />
            <Bar dataKey="mobile" variant="hatched" />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 实心" source="Dither Kit · variant=solid" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Bar dataKey="desktop" variant="solid" />
            <Bar dataKey="mobile" variant="solid" />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 可点击选中" source="Dither Kit · isClickable（点柱或图例切换）" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={threeSeries} config={cfg3}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend isClickable />
            <Tooltip labelKey="month" />
            <Bar dataKey="web" variant="gradient" isClickable />
            <Bar dataKey="ios" variant="dotted" isClickable />
            <Bar dataKey="android" variant="hatched" isClickable />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 虚线描边" source="Dither Kit · strokeVariant=dashed" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Bar dataKey="desktop" variant="solid" strokeVariant="dashed" />
            <Bar dataKey="mobile" variant="solid" strokeVariant="dashed" />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 密集数据（40 天）" source="Dither Kit · 高密度" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={dense} config={cfgDense}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip labelKey="day" />
            <Bar dataKey="v" variant="gradient" />
          </BarChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="柱状 · 带参考线" source="Dither Kit · ReferenceLine 均值线" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <BarChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <ReferenceLine y={200} label="均值" />
            <Bar dataKey="desktop" variant="gradient" />
            <Bar dataKey="mobile" variant="dotted" />
          </BarChart>
        </div>
      </PreviewCard>

      {/* ══════ 曲线 10 个 ══════ */}
      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 渐变面积" source="Dither Kit · AreaChart + gradient" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <AreaChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Area dataKey="desktop" variant="gradient" />
          </AreaChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 折线" source="Dither Kit · LineChart + Line" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <LineChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Line dataKey="desktop" variant="gradient" />
            <Line dataKey="mobile" variant="gradient" />
          </LineChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 堆叠面积" source="Dither Kit · stackType=stacked" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <AreaChart data={threeSeries} config={cfg3} stackType="stacked">
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Area dataKey="web" variant="gradient" />
            <Area dataKey="ios" variant="dotted" />
            <Area dataKey="android" variant="hatched" />
          </AreaChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 点阵面积" source="Dither Kit · variant=dotted" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <AreaChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Area dataKey="desktop" variant="dotted" />
            <Area dataKey="mobile" variant="dotted" />
          </AreaChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 斜线面积" source="Dither Kit · variant=hatched" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <AreaChart data={threeSeries} config={cfg3}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Area dataKey="web" variant="hatched" />
            <Area dataKey="ios" variant="hatched" />
          </AreaChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 实心面积" source="Dither Kit · variant=solid" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <AreaChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Area dataKey="desktop" variant="solid" />
            <Area dataKey="mobile" variant="solid" />
          </AreaChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 虚线" source="Dither Kit · strokeVariant=dashed" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <LineChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Line dataKey="desktop" variant="gradient" strokeVariant="dashed" />
            <Line dataKey="mobile" variant="gradient" strokeVariant="dashed" />
          </LineChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 可选中" source="Dither Kit · isClickable" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <AreaChart data={threeSeries} config={cfg3}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend isClickable />
            <Tooltip labelKey="month" />
            <Area dataKey="web" variant="gradient" isClickable />
            <Area dataKey="ios" variant="dotted" isClickable />
            <Area dataKey="android" variant="hatched" isClickable />
          </AreaChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 密集 40 点" source="Dither Kit · 高频数据" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <AreaChart data={dense} config={cfgDense}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip labelKey="day" />
            <Area dataKey="v" variant="gradient" />
          </AreaChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="曲线 · 双系列对比" source="Dither Kit · 渐变 vs 斜线" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <AreaChart data={twoSeries} config={cfg2}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip labelKey="month" />
            <Area dataKey="desktop" variant="gradient" />
            <Area dataKey="mobile" variant="hatched" />
            <ReferenceLine y={180} label="目标" />
          </AreaChart>
        </div>
      </PreviewCard>

      {/* ══════ 饼图 10 个 ══════ */}
      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 基础" source="Dither Kit · PieChart" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={browsers} config={cfgPie} dataKey="visitors" nameKey="browser">
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="gradient" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 甜甜圈" source="Dither Kit · innerRadius=0.5" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={browsers} config={cfgPie} dataKey="visitors" nameKey="browser" innerRadius={0.5}>
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="gradient" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 细环" source="Dither Kit · innerRadius=0.72" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={browsers} config={cfgPie} dataKey="visitors" nameKey="browser" innerRadius={0.72}>
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="dotted" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 点阵填充" source="Dither Kit · variant=dotted" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={sixSlices} config={cfgPie6} dataKey="visitors" nameKey="browser">
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="dotted" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 斜线填充" source="Dither Kit · variant=hatched" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={sixSlices} config={cfgPie6} dataKey="visitors" nameKey="browser" innerRadius={0.42}>
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="hatched" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 实心" source="Dither Kit · variant=solid" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={browsers} config={cfgPie} dataKey="visitors" nameKey="browser" innerRadius={0.55}>
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="solid" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 六分类" source="Dither Kit · 6 个扇区" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={sixSlices} config={cfgPie6} dataKey="visitors" nameKey="browser" innerRadius={0.3}>
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="gradient" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 粗环" source="Dither Kit · innerRadius=0.62" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={sixSlices} config={cfgPie6} dataKey="visitors" nameKey="browser" innerRadius={0.62}>
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="gradient" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 极细环" source="Dither Kit · innerRadius=0.82" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={sixSlices} config={cfgPie6} dataKey="visitors" nameKey="browser" innerRadius={0.82}>
            <Legend isClickable align="center" />
            <Tooltip />
            <Pie variant="solid" />
          </PieChart>
        </div>
      </PreviewCard>

      <PreviewCard group="1-bit 抖动点阵" title="饼图 · 无图例" source="Dither Kit · 纯图 + 提示" previewClassName="h-72 p-3" fullWidth>
        <div className={BOX}>
          <PieChart data={browsers} config={cfgPie} dataKey="visitors" nameKey="browser" innerRadius={0.48}>
            <Tooltip />
            <Pie variant="hatched" />
          </PieChart>
        </div>
      </PreviewCard>
    </>
  )
}
