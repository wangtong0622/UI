import { useEffect, useRef, useState } from "react"
import { Chart } from "@antv/g2"
import { ResponsiveBar } from "@nivo/bar"
import { ResponsiveHeatMap } from "@nivo/heatmap"
import { ResponsiveLine } from "@nivo/line"
import { ResponsivePie } from "@nivo/pie"
import { ResponsiveRadar } from "@nivo/radar"
import { ResponsiveSankey } from "@nivo/sankey"
import { ResponsiveStream } from "@nivo/stream"
import * as Plot from "@observablehq/plot"
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js"
import { Line } from "react-chartjs-2"
import { VisAxis, VisChordDiagram, VisLine, VisSankey, VisSingleContainer, VisXYContainer } from "@unovis/react"
import { Button } from "@/components/ui/button"
import { Panel, Section } from "@/gallery/frame"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const ink = ["#315f8c", "#2a9d8f", "#e9c46a", "#e76f51", "#6d597a"]
const chartTheme = {
  text: { fill: "#64748b", fontSize: 11 },
  axis: { ticks: { text: { fill: "#64748b" } }, domain: { line: { stroke: "#e2e8f0" } } },
  grid: { line: { stroke: "#e2e8f0" } },
  tooltip: { container: { background: "#fff", color: "#0f172a", fontSize: 12, borderRadius: 8 } },
}
const names = ["设计", "工程", "数据", "销售", "支持"]
const barData = names.map((name, index) => ({ name, 人数: 40 + index * 12 }))
const lineData = [
  {
    id: "访问",
    data: ["一", "二", "三", "四", "五", "六"].map((x, index) => ({ x, y: 20 + index * 8 + (index % 2) * 6 })),
  },
]
const sankey = {
  nodes: [{ id: "访问" }, { id: "注册" }, { id: "试用" }, { id: "付费" }, { id: "流失" }],
  links: [
    { source: "访问", target: "注册", value: 80 },
    { source: "访问", target: "流失", value: 40 },
    { source: "注册", target: "试用", value: 52 },
    { source: "试用", target: "付费", value: 24 },
  ],
}
const heat = names.map((id) => ({
  id,
  data: ["周一", "周二", "周三", "周四", "周五"].map((x, index) => ({ x, y: 10 + index * 7 })),
}))
const stream = ["一", "二", "三", "四", "五", "六"].map((_label, index) => ({
  设计: 12 + index,
  工程: 8 + index * 2,
  数据: 10 + (index % 3) * 4,
}))
const radar = names.map((name, index) => ({
  taste: name,
  表达: 60 + index * 6,
  速度: 50 + index * 8,
  准确: 70 + (index % 2) * 10,
}))
const chord = {
  nodes: names.map((id) => ({ id })),
  links: [
    { source: "设计", target: "工程", value: 12 },
    { source: "工程", target: "数据", value: 9 },
    { source: "数据", target: "销售", value: 7 },
    { source: "销售", target: "支持", value: 5 },
    { source: "支持", target: "设计", value: 4 },
  ],
}
const unovisLine = [0, 1, 2, 3, 4, 5].map((x) => ({ x, y: 8 + x * 6 }))

const engines = [
  "Nivo 柱状",
  "Nivo 折线",
  "Nivo 环形",
  "Nivo 桑基",
  "Nivo 热力",
  "Nivo 河流",
  "Nivo 雷达",
  "Unovis 折线",
  "Unovis 桑基",
  "Unovis 和弦",
  "Chart.js 面积",
  "AntV G2 柱状",
  "Observable Plot",
] as const

type EngineName = (typeof engines)[number]

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="h-72 w-full">{children}</div>
}

function G2Bar() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const chart = new Chart({ container: node, autoFit: true })
    chart.options({
      type: "interval",
      data: barData,
      encode: { x: "name", y: "人数", color: "name" },
      scale: { color: { range: ink } },
      legend: false,
      animate: { enter: { type: "scaleInY" } },
      interaction: { elementHighlight: true, tooltip: true },
    })
    chart.render()
    return () => chart.destroy()
  }, [])
  return <div ref={ref} className="h-72 w-full" />
}

function PlotBar() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const plot = Plot.plot({
      marks: [Plot.barY(barData, { x: "name", y: "人数", fill: ink[0], rx: 4 })],
      marginLeft: 36,
      height: 280,
      width: node.clientWidth || 640,
    })
    node.replaceChildren(plot)
    return () => plot.remove()
  }, [])
  return <div ref={ref} className="h-72 overflow-hidden" />
}

function EngineView({ name }: { name: EngineName }) {
  if (name === "Nivo 柱状") {
    return (
      <Frame>
        <ResponsiveBar
          data={barData}
          keys={["人数"]}
          indexBy="name"
          margin={{ top: 12, right: 12, bottom: 36, left: 40 }}
          padding={0.35}
          colors={ink}
          theme={chartTheme}
          borderRadius={4}
          axisBottom={{ tickSize: 0 }}
          axisLeft={{ tickSize: 0 }}
          enableLabel={false}
          motionConfig="gentle"
        />
      </Frame>
    )
  }
  if (name === "Nivo 折线") {
    return (
      <Frame>
        <ResponsiveLine
          data={lineData}
          margin={{ top: 16, right: 16, bottom: 36, left: 36 }}
          colors={ink}
          theme={chartTheme}
          enablePoints
          pointSize={8}
          useMesh
          motionConfig="gentle"
          axisBottom={{ tickSize: 0 }}
          axisLeft={{ tickSize: 0 }}
        />
      </Frame>
    )
  }
  if (name === "Nivo 环形") {
    return (
      <Frame>
        <ResponsivePie
          data={names.map((id, index) => ({ id, value: 20 + index * 9 }))}
          margin={{ top: 16, right: 16, bottom: 16, left: 16 }}
          innerRadius={0.62}
          padAngle={1.2}
          cornerRadius={4}
          colors={ink}
          enableArcLinkLabels={false}
          motionConfig="gentle"
        />
      </Frame>
    )
  }
  if (name === "Nivo 桑基") {
    return (
      <Frame>
        <ResponsiveSankey
          data={sankey}
          margin={{ top: 8, right: 80, bottom: 8, left: 8 }}
          colors={ink}
          nodeThickness={12}
          nodeSpacing={16}
          motionConfig="gentle"
        />
      </Frame>
    )
  }
  if (name === "Nivo 热力") {
    return (
      <Frame>
        <ResponsiveHeatMap
          data={heat}
          margin={{ top: 8, right: 8, bottom: 36, left: 48 }}
          colors={{ type: "sequential", colors: ["#eef3f8", ink[0]] }}
          axisTop={null}
          axisRight={null}
          motionConfig="gentle"
        />
      </Frame>
    )
  }
  if (name === "Nivo 河流") {
    return (
      <Frame>
        <ResponsiveStream
          data={stream}
          keys={["设计", "工程", "数据"]}
          margin={{ top: 12, right: 12, bottom: 28, left: 28 }}
          colors={ink}
          offsetType="silhouette"
          motionConfig="gentle"
        />
      </Frame>
    )
  }
  if (name === "Nivo 雷达") {
    return (
      <Frame>
        <ResponsiveRadar
          data={radar}
          keys={["表达", "速度", "准确"]}
          indexBy="taste"
          margin={{ top: 24, right: 40, bottom: 24, left: 40 }}
          colors={ink}
          motionConfig="gentle"
        />
      </Frame>
    )
  }
  if (name === "Unovis 折线") {
    return (
      <VisXYContainer data={unovisLine} height={288}>
        <VisLine<typeof unovisLine[number]>
          x={(d) => d.x}
          y={(d) => d.y}
        />
        <VisAxis type="x" />
        <VisAxis type="y" />
      </VisXYContainer>
    )
  }
  if (name === "Unovis 桑基") {
    return (
      <VisSingleContainer data={sankey} height={288}>
        <VisSankey />
      </VisSingleContainer>
    )
  }
  if (name === "Unovis 和弦") {
    return (
      <VisSingleContainer data={chord} height={288}>
        <VisChordDiagram />
      </VisSingleContainer>
    )
  }
  if (name === "Chart.js 面积") {
    return (
      <Line
        data={{
          labels: ["一", "二", "三", "四", "五", "六"],
          datasets: [
            {
              label: "访问",
              data: [12, 19, 16, 28, 24, 33],
              borderColor: ink[0],
              backgroundColor: "rgba(49,95,140,0.16)",
              fill: true,
              tension: 0.35,
              pointRadius: 0,
            },
          ],
        }}
        options={{
          responsive: true,
          interaction: { mode: "index", intersect: false },
          plugins: { legend: { display: false } },
          scales: { x: { grid: { display: false } }, y: { grid: { color: "rgba(0,0,0,0.06)" } } },
        }}
      />
    )
  }
  if (name === "AntV G2 柱状") return <G2Bar />
  return <PlotBar />
}

export function EngineChartsSection() {
  const [engine, setEngine] = useState<EngineName>("Nivo 柱状")
  return (
    <Section
      id="engines"
      kicker="多引擎图表"
      title="换一套画图的库"
      note="看过 Recharts、ECharts、Lightweight Charts、Nivo、Unovis、Chart.js、AntV G2、Observable Plot、Visx、Victory、Highcharts、ApexCharts。Highcharts 和 Apex 的免费许可不适合直接拿来用，Visx 太底层，Victory 这版装不上。下面这 13 张是装进来、而且一次只跑一张的。"
    >
      <Panel title={engine} source="点名字切换，避免五套引擎一起画">
        <div className="mb-4 flex flex-wrap gap-2">
          {engines.map((item) => (
            <Button
              key={item}
              size="sm"
              variant={item === engine ? "default" : "outline"}
              onClick={() => setEngine(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <EngineView name={engine} />
      </Panel>
    </Section>
  )
}
