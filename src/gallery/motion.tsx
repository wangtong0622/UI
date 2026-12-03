import { useState } from "react"
import {
  BellIcon,
  HouseIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"
import SplitText from "@/components/SplitText"
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { Badge } from "@/components/ui/badge"
import { BorderBeam } from "@/components/ui/border-beam"
import { Dock, DockIcon } from "@/components/ui/dock"
import { Marquee } from "@/components/ui/marquee"
import { NumberTicker } from "@/components/ui/number-ticker"
import { TextEffect } from "@/components/ui/text-effect"
import { TextShimmer } from "@/components/ui/text-shimmer"
import { motion } from "motion/react"
import { Focus, Panel, Section } from "@/gallery/frame"

const chips = ["柱状图", "桑基图", "登录窗", "滑动确认", "折线图", "和弦图"]

export function MotionSection() {
  return (
    <Section
      id="motion"
      kicker="动效与特效"
      title="文字、光边、跑马灯、程序坞"
      note="Magic UI、Motion Primitives、React Bits 的动效一次只播一种。换位和光斑是新加的，用来看位移和鼠标跟随。"
    >
      <Focus>
        <Panel title="拆字升起" source="React Bits · SplitText">
          <SplitText
            text="把句子拆开，再让它站起来"
            effect="rise"
            trigger="load"
            className="text-3xl font-medium tracking-tight"
          />
        </Panel>
        <Panel title="模糊入场" source="Motion Primitives">
          <TextEffect per="char" preset="fade-in-blur" className="text-2xl font-medium tracking-tight">
            每个字自己走进来
          </TextEffect>
          <TextShimmer className="mt-4 text-lg font-medium">
            扫过一行光
          </TextShimmer>
          <AnimatedShinyText className="mt-3 text-sm text-muted-foreground">
            Magic UI 的扫光句子
          </AnimatedShinyText>
        </Panel>
        <Panel title="光边卡片" source="Magic UI · Border Beam">
          <div className="relative overflow-hidden rounded-xl border bg-background p-6">
            <p className="text-sm text-muted-foreground">本周活跃</p>
            <p className="mt-2 text-4xl font-medium tracking-tight tabular-nums">
              <NumberTicker value={12840} />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              数字从 0 滚到 12,840，只滚一次。
            </p>
            <BorderBeam size={80} duration={8} />
          </div>
        </Panel>
        <Panel title="程序坞" source="Magic UI · Dock">
          <Dock>
            <DockIcon>
              <HouseIcon />
            </DockIcon>
            <DockIcon>
              <SearchIcon />
            </DockIcon>
            <DockIcon>
              <BellIcon />
            </DockIcon>
            <DockIcon>
              <UserIcon />
            </DockIcon>
            <DockIcon>
              <SettingsIcon />
            </DockIcon>
          </Dock>
        </Panel>
        <Panel title="跑马灯" source="Magic UI · Marquee">
        <Marquee pauseOnHover className="[--duration:28s]">
          {chips.map((chip) => (
            <Badge key={chip} variant="secondary" className="px-3">
              {chip}
            </Badge>
          ))}
        </Marquee>
      </Panel>
        <Panel title="换位" source="Motion">
          <SwapCards />
        </Panel>
        <Panel title="光斑" source="跟随鼠标">
          <Spot />
        </Panel>
      </Focus>
    </Section>
  )
}

function SwapCards() {
  const [front, setFront] = useState(true)
  return (
    <div className="relative h-36 w-full overflow-hidden rounded-xl border">
      <motion.button
        type="button"
        className="absolute top-6 left-4 rounded-xl border bg-card px-4 py-3 text-sm"
        animate={{ x: front ? 0 : 160, y: front ? 0 : 36 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onClick={() => setFront((value) => !value)}
      >
        {front ? "点我换到右边" : "再点回来"}
      </motion.button>
    </div>
  )
}

function Spot() {
  const [pos, setPos] = useState({ x: 48, y: 48 })
  return (
    <div
      className="relative h-40 w-full overflow-hidden rounded-xl border bg-muted/40"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        setPos({ x: event.clientX - rect.left, y: event.clientY - rect.top })
      }}
    >
      <div
        className="pointer-events-none absolute size-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/40 blur-2xl"
        style={{ left: pos.x, top: pos.y }}
      />
      <p className="relative p-4 text-sm">光跟着鼠标走</p>
    </div>
  )
}
