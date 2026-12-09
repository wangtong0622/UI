import {
  AreaChart,
  BarChart,
  HeatmapChart,
  LineChart,
  PieChart,
  RadarChart,
  SankeyChart,
  ScatterPlot,
} from "goldenchart"
import { PreviewCard } from "@/gallery/frame"

/* ───────── 数据 ───────── */
const bar = [
  { label: "Q1", value: 1240 },
  { label: "Q2", value: 1860 },
  { label: "Q3", value: 1520 },
  { label: "Q4", value: 2340 },
]

const barMore = [
  { label: "1月", value: 820 },
  { label: "2月", value: 940 },
  { label: "3月", value: 760 },
  { label: "4月", value: 1120 },
  { label: "5月", value: 1340 },
  { label: "6月", value: 1180 },
  { label: "7月", value: 1520 },
  { label: "8月", value: 1680 },
]

const grouped = [
  { label: "Q1", values: { desktop: 1240, mobile: 860 } },
  { label: "Q2", values: { desktop: 1860, mobile: 1120 } },
  { label: "Q3", values: { desktop: 1520, mobile: 980 } },
  { label: "Q4", values: { desktop: 2340, mobile: 1420 } },
]

const multi = [
  { label: "Q1", values: { desktop: 1240, mobile: 860, tablet: 420 } },
  { label: "Q2", values: { desktop: 1860, mobile: 1120, tablet: 560 } },
  { label: "Q3", values: { desktop: 1520, mobile: 980, tablet: 480 } },
  { label: "Q4", values: { desktop: 2340, mobile: 1420, tablet: 640 } },
]

const lineSeries = [
  {
    id: "桌面端",
    points: [820, 940, 760, 1120, 1340, 1180, 1520, 1680].map((v, i) => ({ x: i, y: v })),
  },
]

const lineMulti = [
  { id: "桌面端", points: [820, 940, 760, 1120, 1340].map((v, i) => ({ x: i, y: v })) },
  { id: "移动端", points: [540, 680, 520, 780, 920].map((v, i) => ({ x: i, y: v })) },
]

const pie = [
  { label: "Chrome", value: 4820 },
  { label: "Safari", value: 3240 },
  { label: "Edge", value: 1980 },
  { label: "Firefox", value: 1120 },
  { label: "其他", value: 640 },
]

const scatter = Array.from({ length: 40 }, (_, i) => ({
  label: `${i}`,
  x: 20 + i * 1.6 + Math.sin(i * 0.7) * 8,
  y: 30 + i * 1.2 + Math.cos(i * 0.5) * 18 + (i % 5) * 6,
}))

const RADAR_AXES = ["性能", "可用性", "设计", "文档", "生态", "维护"]
const radarSeries = [
  { id: "当前版本", values: [88, 92, 78, 64, 82, 71] },
  { id: "上季度", values: [72, 84, 90, 58, 76, 88] },
]

const heat = Array.from({ length: 7 * 12 }, (_, i) => ({
  x: i % 12,
  y: Math.floor(i / 12),
  value: Math.round(20 + Math.abs(Math.sin(i * 0.7)) * 80 + Math.cos(i * 0.3) * 15),
}))

// Sankey 节点与流向
const sankeyNodes = [
  { id: "search", label: "自然搜索" },
  { id: "direct", label: "直接访问" },
  { id: "social", label: "社交媒体" },
  { id: "landing", label: "落地页" },
  { id: "docs", label: "文档" },
  { id: "signup", label: "注册" },
  { id: "paid", label: "付费" },
]
const sankeyLinks = [
  { source: "search", target: "landing", value: 620 },
  { source: "direct", target: "landing", value: 380 },
  { source: "social", target: "landing", value: 240 },
  { source: "landing", target: "docs", value: 520 },
  { source: "landing", target: "signup", value: 420 },
  { source: "docs", target: "signup", value: 310 },
  { source: "signup", target: "paid", value: 180 },
]

const W = 460
const H = 280

/** 卡片外壳：统一尺寸 + 居中 */
function Frame({ children }: { children: React.ReactNode }) {
  return <div className="flex h-full items-center justify-center overflow-hidden">{children}</div>
}

export function HanddrawnChartSection() {
  return (
    <>
{/* ══════ 柱状 6 个 ══════ */}
      <PreviewCard group="手绘 · 28 种皮肤" title="柱状 · 黑板" source="goldenchart · vibe=chalkboard" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <BarChart width={W} height={H} vibe="chalkboard" data={bar} title="季度营收" description="单位：万元" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="柱状 · 蓝图" source="goldenchart · vibe=clean_blueprint" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <BarChart width={W} height={H} vibe="clean_blueprint" data={barMore} title="月度趋势" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="柱状 · 水彩" source="goldenchart · vibe=watercolor" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <BarChart width={W} height={H} vibe="watercolor" data={bar} title="艺术化呈现" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="柱状 · 报纸" source="goldenchart · vibe=newsprint" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <BarChart width={W} height={H} vibe="newsprint" data={barMore} title="编辑部风格" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="柱状 · 分组" source="goldenchart · mode=grouped" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <BarChart width={W} height={H} vibe="quiet_indigo" mode="grouped" data={grouped} title="双端对比" showLegend />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="柱状 · 堆叠" source="goldenchart · mode=stacked" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <BarChart width={W} height={H} vibe="marker" mode="stacked" data={multi} title="三端构成" showLegend />
        </Frame>
      </PreviewCard>

      {/* ══════ 曲线 6 个 ══════ */}
      <PreviewCard group="手绘 · 28 种皮肤" title="曲线 · 铅笔" source="goldenchart · vibe=pencil" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <LineChart width={W} height={H} vibe="pencil" series={lineSeries} title="增长曲线" showPoints />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="曲线 · 达芬奇手稿" source="goldenchart · vibe=davinci_journal" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <LineChart width={W} height={H} vibe="davinci_journal" series={lineSeries} title="手稿笔记" showPoints />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="曲线 · 终端" source="goldenchart · vibe=terminal" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <LineChart width={W} height={H} vibe="terminal" series={lineMulti} title="系统监控" showLegend />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="曲线 · 合成波" source="goldenchart · vibe=synthwave" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <LineChart width={W} height={H} vibe="synthwave" series={lineMulti} title="重制风格" showLegend />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="面积 · 荧光笔" source="goldenchart · vibe=highlighter" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <AreaChart width={W} height={H} vibe="highlighter" series={lineSeries} title="荧光标注" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="面积 · 牛皮纸" source="goldenchart · vibe=kraft" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <AreaChart width={W} height={H} vibe="kraft" series={lineMulti} title="手账本" showLegend />
        </Frame>
      </PreviewCard>

      {/* ══════ 饼图 6 个 ══════ */}
      <PreviewCard group="手绘 · 28 种皮肤" title="饼图 · 便利贴" source="goldenchart · vibe=sticky_note" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <PieChart width={W} height={H} vibe="sticky_note" data={pie} title="浏览器份额" showLabels />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="饼图 · 孔版印刷" source="goldenchart · vibe=risograph" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <PieChart width={W} height={H} vibe="risograph" data={pie} title="印刷质感" innerRadius={64} />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="饼图 · 蜡笔" source="goldenchart · vibe=crayon" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <PieChart width={W} height={H} vibe="crayon" data={pie} title="儿童画风" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="饼图 · 白板" source="goldenchart · vibe=whiteboard" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <PieChart width={W} height={H} vibe="whiteboard" data={pie} title="会议白板" innerRadius={52} showLabels />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="饼图 · 琥珀 CRT" source="goldenchart · vibe=amber_crt" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <PieChart width={W} height={H} vibe="amber_crt" data={pie} title="复古显示" innerRadius={48} />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="饼图 · 装饰艺术" source="goldenchart · vibe=art_deco" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <PieChart width={W} height={H} vibe="art_deco" data={pie} title="盖茨比" showLabels />
        </Frame>
      </PreviewCard>

      {/* ══════ 其他类型 6 个 ══════ */}
      <PreviewCard group="手绘 · 28 种皮肤" title="散点 · 植物志" source="goldenchart · ScatterPlot" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <ScatterPlot width={W} height={H} vibe="botanical" data={scatter} title="相关性" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="雷达 · 漫画" source="goldenchart · RadarChart" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <RadarChart width={W} height={H} vibe="comic_book" axes={RADAR_AXES} series={radarSeries} title="能力评估" showLegend />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="热力 · 午夜" source="goldenchart · HeatmapChart" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <HeatmapChart width={W} height={H} vibe="midnight" data={heat} title="活动密度" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="桑基 · 打字机" source="goldenchart · SankeyChart" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <SankeyChart width={W} height={H} vibe="typewriter" nodes={sankeyNodes} links={sankeyLinks} title="流量去向" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="柱状 · 凌乱笔记" source="goldenchart · vibe=chaotic_notebook" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <BarChart width={W} height={H} vibe="chaotic_notebook" data={barMore} title="草稿纸" />
        </Frame>
      </PreviewCard>

      <PreviewCard group="手绘 · 28 种皮肤" title="柱状 · 墨线" source="goldenchart · vibe=ink" previewClassName="h-80 p-2" fullWidth>
        <Frame>
          <BarChart width={W} height={H} vibe="ink" data={bar} title="钢笔速写" />
        </Frame>
      </PreviewCard>
    </>
  )
}
