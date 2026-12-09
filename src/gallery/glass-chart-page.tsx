import { AreaChartWidget } from "@/components/ein-ui/area-chart-widget"
import { GlassBarWidget } from "@/components/ein-ui/glass-bar-widget"
import { GlassGauge } from "@/components/ein-ui/glass-gauge"
import { GlassPieWidget } from "@/components/ein-ui/glass-pie-widget"
import { PreviewCard, GalleryPage } from "@/gallery/frame"

/* ───────── 数据 ───────── */
const monthly = [
  { label: "1月", value: 820 },
  { label: "2月", value: 940 },
  { label: "3月", value: 760 },
  { label: "4月", value: 1120 },
  { label: "5月", value: 1340 },
  { label: "6月", value: 1180 },
  { label: "7月", value: 1520 },
  { label: "8月", value: 1680 },
  { label: "9月", value: 1440 },
  { label: "10月", value: 1820 },
  { label: "11月", value: 1960 },
  { label: "12月", value: 2180 },
]

const weekly = [
  { label: "周一", value: 320 },
  { label: "周二", value: 480 },
  { label: "周三", value: 410 },
  { label: "周四", value: 620 },
  { label: "周五", value: 720 },
  { label: "周六", value: 540 },
  { label: "周日", value: 380 },
]

const hourly = Array.from({ length: 24 }, (_, i) => ({
  label: `${i}`,
  value: Math.round(120 + Math.sin(i * 0.6) * 80 + (i > 8 && i < 20 ? 140 : 0) + Math.cos(i * 0.3) * 40),
}))

const quarterly = [
  { label: "Q1", value: 2420 },
  { label: "Q2", value: 3180 },
  { label: "Q3", value: 2860 },
  { label: "Q4", value: 3940 },
]

const share = [
  { label: "Chrome", value: 4820 },
  { label: "Safari", value: 3240 },
  { label: "Edge", value: 1980 },
  { label: "Firefox", value: 1120 },
  { label: "其他", value: 640 },
]

const source = [
  { label: "自然搜索", value: 6200 },
  { label: "直接访问", value: 3800 },
  { label: "社交媒体", value: 2400 },
  { label: "邮件", value: 1200 },
]

/* 玻璃需要有彩色背景才看得出折射/模糊，所以每张卡都包一层渐变 */
const BG_TONES = {
  indigo: "bg-[linear-gradient(135deg,#312e81_0%,#4f46e5_40%,#0e7490_100%)]",
  violet: "bg-[linear-gradient(135deg,#4c1d95_0%,#7c3aed_45%,#db2777_100%)]",
  teal: "bg-[linear-gradient(135deg,#134e4a_0%,#0d9488_45%,#0284c7_100%)]",
  amber: "bg-[linear-gradient(135deg,#78350f_0%,#d97706_45%,#be123c_100%)]",
  slate: "bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_45%,#334155_100%)]",
  rose: "bg-[linear-gradient(135deg,#4c0519_0%,#be123c_45%,#7c2d12_100%)]",
}

function BG({ tone, children }: { tone: keyof typeof BG_TONES; children: React.ReactNode }) {
  return (
    <div className={`relative flex h-full items-center justify-center p-6 ${BG_TONES[tone]}`}>
      {/* 背景光斑，让玻璃的高光有东西可折 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-10 -top-10 size-40 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-12 right-0 size-44 rounded-full bg-white/12 blur-3xl" />
      </div>
      <div className="relative w-full max-w-sm">{children}</div>
    </div>
  )
}

export function GlassChartPage() {
  return (
    <GalleryPage
      id="glass-chart"
      kicker="数据"
      title="玻璃图表"
      note="Ein UI（shadcn registry，MIT）的玻璃拟态图表：半透明 + 背景模糊 + 内高光 + 外发光。柱状/曲线/饼/仪表四种，配深色渐变背景看折射效果。"
    >
      {/* ══════ 柱状 4 个 ══════ */}
      <PreviewCard title="玻璃柱状 · 月度 12 根" source="Ein UI · 错峰入场" previewClassName="h-80 p-0" fullWidth>
        <BG tone="indigo">
          <GlassBarWidget
            title="月度访问量"
            subtitle="2026 全年"
            value="218,400"
            change="+12.4%"
            data={monthly}
            glowColor="cyan"
          />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃柱状 · 周视图" source="Ein UI · 7 根宽柱" previewClassName="h-80 p-0" fullWidth>
        <BG tone="violet">
          <GlassBarWidget
            title="每周活跃"
            subtitle="最近 7 天"
            value="12,860"
            change="+5.1%"
            data={weekly}
            glowColor="purple"
            gapRatio={0.42}
            radius={4}
          />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃柱状 · 24 小时" source="Ein UI · 高密度抽稀标签" previewClassName="h-80 p-0" fullWidth>
        <BG tone="teal">
          <GlassBarWidget
            title="每小时请求"
            subtitle="今天"
            value="48,220"
            change="-2.3%"
            data={hourly}
            glowColor="green"
            gapRatio={0.24}
            radius={1.5}
          />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃柱状 · 季度对比" source="Ein UI · 4 根粗柱" previewClassName="h-80 p-0" fullWidth>
        <BG tone="amber">
          <GlassBarWidget
            title="季度营收"
            subtitle="单位：万元"
            value="12,400"
            change="+18.9%"
            data={quarterly}
            glowColor="amber"
            gapRatio={0.5}
            radius={6}
          />
        </BG>
      </PreviewCard>

      {/* ══════ 曲线 4 个 ══════ */}
      <PreviewCard title="玻璃曲线 · 青色" source="Ein UI · AreaChartWidget" previewClassName="h-80 p-0" fullWidth>
        <BG tone="indigo">
          <AreaChartWidget
            title="收入趋势"
            subtitle="按月统计"
            value="¥428,500"
            change="+12.4%"
            data={monthly}
            glowColor="cyan"
          />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃曲线 · 紫色" source="Ein UI · 平滑贝塞尔" previewClassName="h-80 p-0" fullWidth>
        <BG tone="violet">
          <AreaChartWidget
            title="活跃用户"
            subtitle="最近 12 个月"
            value="86,420"
            change="+8.7%"
            data={weekly}
            glowColor="purple"
          />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃曲线 · 绿色" source="Ein UI · 面积渐变填充" previewClassName="h-80 p-0" fullWidth>
        <BG tone="teal">
          <AreaChartWidget
            title="请求吞吐"
            subtitle="24 小时"
            value="1.24M"
            change="-1.8%"
            data={hourly}
            glowColor="green"
          />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃曲线 · 粉色" source="Ein UI · 双色渐变描边" previewClassName="h-80 p-0" fullWidth>
        <BG tone="rose">
          <AreaChartWidget
            title="转化率"
            subtitle="上周"
            value="6.82%"
            change="+2.1%"
            data={quarterly}
            glowColor="pink"
          />
        </BG>
      </PreviewCard>

      {/* ══════ 饼图 4 个 ══════ */}
      <PreviewCard title="玻璃饼 · 甜甜圈" source="Ein UI · innerRadius 0.62" previewClassName="h-80 p-0" fullWidth>
        <BG tone="indigo">
          <GlassPieWidget title="浏览器份额" subtitle="最近 30 天" data={share} glowColor="cyan" innerRadius={0.62} />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃饼 · 实心" source="Ein UI · innerRadius 0" previewClassName="h-80 p-0" fullWidth>
        <BG tone="violet">
          <GlassPieWidget
            title="流量来源"
            subtitle="按渠道"
            data={source}
            glowColor="purple"
            innerRadius={0}
            gapDeg={1.4}
          />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃饼 · 细环" source="Ein UI · innerRadius 0.78" previewClassName="h-80 p-0" fullWidth>
        <BG tone="teal">
          <GlassPieWidget
            title="设备分布"
            subtitle="移动优先"
            data={share}
            glowColor="green"
            innerRadius={0.78}
            gapDeg={3}
          />
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃饼 · 悬停分离" source="Ein UI · 切片向外推 3px" previewClassName="h-80 p-0" fullWidth>
        <BG tone="slate">
          <GlassPieWidget
            title="收入构成"
            subtitle="悬停看占比"
            data={source}
            glowColor="blue"
            innerRadius={0.5}
            gapDeg={4}
          />
        </BG>
      </PreviewCard>

      {/* ══════ 仪表 3 个 ══════ */}
      <PreviewCard title="玻璃仪表 · 青色" source="Ein UI · GlassGauge" previewClassName="h-80 p-0" fullWidth>
        <BG tone="indigo">
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <GlassGauge value={72} max={100} size="lg" label="CPU 使用率" colorScheme="cyan" animated showValue />
            <p className="text-xs text-white/50">72 / 100 · 正常</p>
          </div>
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃仪表 · 渐变" source="Ein UI · colorScheme=gradient" previewClassName="h-80 p-0" fullWidth>
        <BG tone="violet">
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <GlassGauge value={86} max={100} size="lg" label="存储占用" colorScheme="gradient" animated showValue />
            <p className="text-xs text-white/50">86 GB / 100 GB</p>
          </div>
        </BG>
      </PreviewCard>

      <PreviewCard title="玻璃仪表 · 小尺寸" source="Ein UI · size=sm" previewClassName="h-80 p-0" fullWidth>
        <BG tone="teal">
          <div className="flex h-full items-center justify-center gap-6">
            <GlassGauge value={45} size="sm" label="内存" colorScheme="green" animated showValue />
            <GlassGauge value={68} size="sm" label="磁盘" colorScheme="cyan" animated showValue />
            <GlassGauge value={92} size="sm" label="网络" colorScheme="orange" animated showValue />
          </div>
        </BG>
      </PreviewCard>
    </GalleryPage>
  )
}
