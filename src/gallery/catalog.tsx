import { useState } from "react"
import { BellIcon, HouseIcon, SearchIcon } from "lucide-react"
import hero from "@/assets/hero.png"
import BlurText from "@/components/BlurText"
import CircularText from "@/components/CircularText"
import ClickSpark from "@/components/ClickSpark"
import CountUp from "@/components/CountUp"
import Counter from "@/components/Counter"
import DecryptedText from "@/components/DecryptedText"
import FadeContent from "@/components/FadeContent"
import GlitchText from "@/components/GlitchText"
import GradientText from "@/components/GradientText"
import Magnet from "@/components/Magnet"
import PixelCard from "@/components/PixelCard"
import RotatingText from "@/components/RotatingText"
import ShinyText from "@/components/ShinyText"
import SpotlightCard from "@/components/SpotlightCard"
import StarBorder from "@/components/StarBorder"
import TiltedCard from "@/components/TiltedCard"
import TrueFocus from "@/components/TrueFocus"
import ActionSearchBar from "@/components/kokonutui/action-search-bar"
import AIDiffReview from "@/components/kokonutui/ai-diff-review"
import AIModelSelector from "@/components/kokonutui/ai-model-selector"
import AIToolApproval from "@/components/kokonutui/ai-tool-approval"
import AppleActivityCard from "@/components/kokonutui/apple-activity-card"
import AttractButton from "@/components/kokonutui/attract-button"
import BellButton from "@/components/kokonutui/bell-button"
import CardFlip from "@/components/kokonutui/card-flip"
import EmptyState from "@/components/kokonutui/empty-state"
import KokonutGlitch from "@/components/kokonutui/glitch-text"
import GradientButton from "@/components/kokonutui/gradient-button"
import HoldButton from "@/components/kokonutui/hold-button"
import InlineAlert from "@/components/kokonutui/inline-alert"
import LiquidGauge from "@/components/kokonutui/liquid-gauge"
import MetricCard from "@/components/kokonutui/metric-card"
import ParticleButton from "@/components/kokonutui/particle-button"
import PromiseToast from "@/components/kokonutui/promise-toast"
import PullCord from "@/components/kokonutui/pull-cord"
import SaveStatus from "@/components/kokonutui/save-status"
import SplitFlapText from "@/components/kokonutui/split-flap-text"
import StatusIslandDemo from "@/components/kokonutui/status-island"
import SwitchButton from "@/components/kokonutui/switch-button"
import TearButton from "@/components/kokonutui/tear-button"
import TypewriterTitle from "@/components/kokonutui/type-writer"
import UptimeCard from "@/components/kokonutui/uptime-card"
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"
import { AnimatedList } from "@/components/ui/animated-list"
import { AuroraText } from "@/components/ui/aurora-text"
import { Badge } from "@/components/ui/badge"
import { BorderTrail } from "@/components/ui/border-trail"
import { Button } from "@/components/ui/button"
import { DotPattern } from "@/components/ui/dot-pattern"
import { HyperText } from "@/components/ui/hyper-text"
import { InfiniteSlider } from "@/components/ui/infinite-slider"
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"
import { MagicCard } from "@/components/ui/magic-card"
import { Meteors } from "@/components/ui/meteors"
import { MorphingText } from "@/components/ui/morphing-text"
import { NeonGradientCard } from "@/components/ui/neon-gradient-card"
import { OrbitingCircles } from "@/components/ui/orbiting-circles"
import { PulsatingButton } from "@/components/ui/pulsating-button"
import { RainbowButton } from "@/components/ui/rainbow-button"
import { RetroGrid } from "@/components/ui/retro-grid"
import { RippleButton } from "@/components/ui/ripple-button"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { SlidingNumber } from "@/components/ui/sliding-number"
import { SparklesText } from "@/components/ui/sparkles-text"
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation as TerminalLine,
} from "@/components/ui/terminal"
import { TextAnimate } from "@/components/ui/text-animate"
import { TextLoop } from "@/components/ui/text-loop"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { WordRotate } from "@/components/ui/word-rotate"
import { Focus, Panel, Section } from "@/gallery/frame"

const words = ["柱状图", "桑基图", "和弦图", "登录窗", "小提琴图"]

export function MoreButtonsSection() {
  const [paid, setPaid] = useState(false)

  return (
    <Section
      id="more-buttons"
      kicker="按钮库"
      title="同一件事，八种按法"
      note="Magic UI、React Bits、Kokonut UI 里能直接按的按钮。滑动确认在上面那一栏。这里看按住、撕下、粒子、星光边和拉绳。"
    >
      <Focus>
        <Panel title="微光" source="Magic UI">
          <ShimmerButton>发布</ShimmerButton>
        </Panel>
        <Panel title="波纹" source="Magic UI">
          <RippleButton>点一下</RippleButton>
        </Panel>
        <Panel title="脉冲" source="Magic UI">
          <PulsatingButton>立即开始</PulsatingButton>
        </Panel>
        <Panel title="彩虹边" source="Magic UI">
          <RainbowButton>继续</RainbowButton>
        </Panel>
        <Panel title="悬停滑出" source="Magic UI">
          <InteractiveHoverButton>查看方案</InteractiveHoverButton>
        </Panel>
        <Panel title="渐变" source="Kokonut UI">
          <div className="flex flex-wrap gap-2">
            <GradientButton>翠绿</GradientButton>
            <GradientButton variant="purple">紫色</GradientButton>
            <GradientButton variant="orange">橙色</GradientButton>
          </div>
        </Panel>
        <Panel title="按住确认" source="Kokonut UI">
          <HoldButton onHoldComplete={() => setPaid(true)}>
            {paid ? "已确认" : "按住以确认"}
          </HoldButton>
        </Panel>
        <Panel title="粒子按钮" source="Kokonut UI">
          <ParticleButton
            onClick={() => new Promise((resolve) => window.setTimeout(resolve, 600))}
          >
            保存
          </ParticleButton>
        </Panel>
        <Panel title="撕下" source="Kokonut UI">
          <TearButton label="作废这张草稿" />
        </Panel>
        <Panel title="订阅铃" source="Kokonut UI">
          <BellButton />
        </Panel>
        <Panel title="磁吸" source="React Bits">
          <Magnet>
            <Button variant="outline">靠近试试</Button>
          </Magnet>
        </Panel>
        <Panel title="点击火花" source="React Bits">
          <ClickSpark>
            <Button>点出火花</Button>
          </ClickSpark>
        </Panel>
        <Panel title="星光边" source="React Bits">
          <StarBorder>绕一圈光</StarBorder>
        </Panel>
        <Panel title="吸引粒子" source="Kokonut UI">
          <AttractButton>靠近</AttractButton>
        </Panel>
        <Panel title="拉绳开关" source="Kokonut UI">
          <PullCord label="夜间模式" />
        </Panel>
        <Panel title="主题开关" source="Kokonut UI">
          <SwitchButton />
        </Panel>
      </Focus>
    </Section>
  )
}

export function TextSection() {
  return (
    <Section
      id="text"
      kicker="文字动效"
      title="同一句话的不同出场"
      note="React Bits、Magic UI、Motion Primitives、Kokonut UI。每张卡片只放一种，方便对比好不好看。"
    >
      <Focus>
        <Panel title="模糊入场" source="React Bits · BlurText">
          <BlurText text="句子从模糊里站出来" className="text-2xl font-medium" />
        </Panel>
        <Panel title="真聚焦" source="React Bits">
          <TrueFocus sentence="看清每一个词" />
        </Panel>
        <Panel title="扫光字" source="React Bits">
          <ShinyText text="光从字上走过去" className="text-2xl font-medium" />
        </Panel>
        <Panel title="渐变字" source="React Bits">
          <GradientText className="text-2xl font-medium">颜色在句子里流动</GradientText>
        </Panel>
        <Panel title="解密" source="React Bits">
          <DecryptedText text="把乱码还原成这句话" className="text-xl" />
        </Panel>
        <Panel title="故障" source="React Bits">
          <GlitchText className="text-3xl font-medium">故障一下</GlitchText>
        </Panel>
        <Panel title="轮换" source="React Bits">
          <div className="text-2xl font-medium">
            <RotatingText texts={words} />
          </div>
        </Panel>
        <Panel title="环形字" source="React Bits">
          <CircularText text="组件陈列 · 本地预览 · " size={140} />
        </Panel>
        <Panel title="数字滚入" source="React Bits · CountUp">
          <CountUp to={12840} className="text-4xl font-medium tabular-nums" />
        </Panel>
        <Panel title="翻牌数字" source="React Bits · Counter">
          <Counter value={2480} className="text-4xl font-medium" />
        </Panel>
        <Panel title="滑动数字" source="Motion Primitives">
          <SlidingNumber value={864} />
        </Panel>
        <Panel title="打字" source="Magic UI">
          <TypingAnimation className="text-xl font-medium">正在把组件装进这页</TypingAnimation>
        </Panel>
        <Panel title="换词" source="Magic UI">
          <WordRotate words={words} className="text-2xl font-medium" />
        </Panel>
        <Panel title="变形" source="Magic UI">
          <MorphingText texts={["柱状图", "桑基图", "和弦图"]} className="text-3xl" />
        </Panel>
        <Panel title="极光字" source="Magic UI">
          <AuroraText className="text-3xl font-medium">极光从字里透出来</AuroraText>
        </Panel>
        <Panel title="乱序还原" source="Magic UI">
          <HyperText className="text-2xl font-medium">HYPER TEXT</HyperText>
        </Panel>
        <Panel title="火花字" source="Magic UI">
          <SparklesText className="text-2xl">带一点火星</SparklesText>
        </Panel>
        <Panel title="渐变流动" source="Magic UI">
          <AnimatedGradientText>跟着光标读完这一行</AnimatedGradientText>
        </Panel>
        <Panel title="逐段出现" source="Magic UI">
          <TextAnimate by="word">把词一个一个放上来</TextAnimate>
        </Panel>
        <Panel title="循环句子" source="Motion Primitives">
          <TextLoop className="text-xl font-medium">
            <span>先看按钮</span>
            <span>再看图表</span>
            <span>最后决定留哪套</span>
          </TextLoop>
        </Panel>
        <Panel title="翻板字" source="Kokonut UI">
          <SplitFlapText words={["现在登机", "12 号门", "准点", "最后召集"]} />
        </Panel>
        <Panel title="打字机" source="Kokonut UI">
          <TypewriterTitle
            sequences={[
              { text: "把词典里的图都摆出来" },
              { text: "再看哪一张顺眼" },
            ]}
          />
        </Panel>
        <Panel title="故障字" source="Kokonut UI">
          <KokonutGlitch text="再故障一次" className="text-3xl font-medium" />
        </Panel>
      </Focus>
    </Section>
  )
}

export function SurfaceSection() {
  return (
    <Section
      id="surfaces"
      kicker="表面与特效"
      title="卡片、背景、轨道"
      note="这些是落地页上常见的表面。放在数据页里会吵，单独看才能判断要不要留。"
    >
      <Focus>
        <Panel title="跟随光标的卡片" source="Magic UI · Magic Card">
          <MagicCard className="rounded-xl border p-6">
            <p className="text-sm text-muted-foreground">把鼠标移到卡片上</p>
            <p className="mt-2 text-lg font-medium">光斑跟着走</p>
          </MagicCard>
        </Panel>
        <Panel title="霓虹边" source="Magic UI">
          <NeonGradientCard className="p-6">
            <p className="text-lg font-medium">一圈霓虹</p>
          </NeonGradientCard>
        </Panel>
        <Panel title="聚光" source="React Bits">
          <SpotlightCard className="rounded-xl border p-6">
            <p className="text-lg font-medium">聚光灯只照鼠标底下</p>
          </SpotlightCard>
        </Panel>
        <Panel title="像素" source="React Bits">
          <PixelCard className="h-40 rounded-xl border" theme="light">
            <div className="flex h-40 items-center justify-center text-sm">悬停看像素</div>
          </PixelCard>
        </Panel>
        <Panel title="倾斜" source="React Bits">
          <TiltedCard
            imageSrc={hero}
            altText="示例封面"
            captionText="倾斜卡片"
            containerHeight="220px"
            imageHeight="220px"
          />
        </Panel>
        <Panel title="流星" source="Magic UI">
          <div className="relative h-40 w-full overflow-hidden rounded-xl border">
            <Meteors number={12} />
            <p className="relative p-6 text-sm">背景流星，不挡内容</p>
          </div>
        </Panel>
        <Panel title="透视网格" source="Magic UI">
          <div className="relative h-40 w-full overflow-hidden rounded-xl border">
            <RetroGrid />
          </div>
        </Panel>
        <Panel title="点阵" source="Magic UI">
          <div className="relative h-40 w-full overflow-hidden rounded-xl border">
            <DotPattern className="opacity-60" />
          </div>
        </Panel>
        <Panel title="轨道" source="Magic UI">
          <div className="relative flex h-56 w-full items-center justify-center overflow-hidden">
            <OrbitingCircles radius={72}>
              <HouseIcon className="size-4" />
            </OrbitingCircles>
            <OrbitingCircles radius={112} reverse>
              <SearchIcon className="size-4" />
              <BellIcon className="size-4" />
            </OrbitingCircles>
            <span className="text-sm">中心</span>
          </div>
        </Panel>
        <Panel title="边线游走" source="Motion Primitives">
          <div className="relative w-full overflow-hidden rounded-xl border p-8">
            <BorderTrail />
            <p className="text-sm">光沿着边走一圈</p>
          </div>
        </Panel>
        <Panel title="无限滑条" source="Motion Primitives">
          <InfiniteSlider gap={12}>
            {words.map((word) => (
              <Badge key={word} variant="secondary">
                {word}
              </Badge>
            ))}
          </InfiniteSlider>
        </Panel>
        <Panel title="终端" source="Magic UI">
          <Terminal>
            <TerminalLine>安装 shadcn chart</TerminalLine>
            <AnimatedSpan>柱状、折线、面积已经就位</AnimatedSpan>
            <TerminalLine>再装 ECharts 的桑基和和弦</TerminalLine>
          </Terminal>
        </Panel>
        <Panel title="通知列表" source="Magic UI">
          <AnimatedList>
            {["新的试用", "一份付费", "一条退回"].map((item) => (
              <div key={item} className="rounded-lg border bg-background px-3 py-2 text-sm">
                {item}
              </div>
            ))}
          </AnimatedList>
        </Panel>
        <Panel title="淡入容器" source="React Bits">
          <FadeContent>
            <p className="text-lg font-medium">滚到这里才出现</p>
          </FadeContent>
        </Panel>
      </Focus>
    </Section>
  )
}

export function ProductSection() {
  return (
    <Section
      id="product"
      kicker="产品组件"
      title="登录之后才会用到的"
      note="Kokonut UI 里带示例数据的产品块：命令面板、模型选择、工具审批、差异审阅、指标、可用性和空状态。没有再包一层假数据。"
    >
      <Focus>
        <Panel title="命令面板" source="Kokonut UI">
          <ActionSearchBar />
        </Panel>
        <Panel title="模型选择" source="Kokonut UI">
          <AIModelSelector />
        </Panel>
        <Panel title="工具审批" source="Kokonut UI">
          <AIToolApproval />
        </Panel>
        <Panel title="差异审阅" source="Kokonut UI">
          <AIDiffReview />
        </Panel>
        <Panel title="指标卡" source="Kokonut UI">
          <MetricCard />
        </Panel>
        <Panel title="液位" source="Kokonut UI">
          <LiquidGauge />
        </Panel>
        <Panel title="活动环" source="Kokonut UI">
          <AppleActivityCard />
        </Panel>
        <Panel title="可用性" source="Kokonut UI">
          <UptimeCard />
        </Panel>
        <Panel title="空状态" source="Kokonut UI">
          <EmptyState />
        </Panel>
        <Panel title="保存状态" source="Kokonut UI">
          <SaveStatus />
        </Panel>
        <Panel title="部署告警" source="Kokonut UI">
          <InlineAlert />
        </Panel>
        <Panel title="状态岛" source="Kokonut UI">
          <StatusIslandDemo />
        </Panel>
        <Panel title="承诺提示" source="Kokonut UI">
          <PromiseToast />
        </Panel>
        <Panel title="翻转卡片" source="Kokonut UI">
          <CardFlip
            className="h-48"
            front={
              <div className="flex h-full items-center justify-center text-sm">正面 · 点我翻面</div>
            }
            back={
              <div className="flex h-full items-center justify-center text-sm">背面 · 再点一次</div>
            }
          />
        </Panel>
      </Focus>
    </Section>
  )
}
