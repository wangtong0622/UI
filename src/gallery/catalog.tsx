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
import { PreviewCard } from "@/gallery/frame"

const words = ["柱状图", "桑基图", "和弦图", "登录窗", "小提琴图"]

export function MoreButtonsSection() {
  const [paid, setPaid] = useState(false)

  return (
    <>
      
        <PreviewCard title="微光" source="Magic UI">
          <ShimmerButton>发布</ShimmerButton>
        </PreviewCard>
        <PreviewCard title="波纹" source="Magic UI">
          <RippleButton>点一下</RippleButton>
        </PreviewCard>
        <PreviewCard title="脉冲" source="Magic UI">
          <PulsatingButton>立即开始</PulsatingButton>
        </PreviewCard>
        <PreviewCard title="彩虹边" source="Magic UI">
          <RainbowButton>继续</RainbowButton>
        </PreviewCard>
        <PreviewCard title="悬停滑出" source="Magic UI">
          <InteractiveHoverButton>查看方案</InteractiveHoverButton>
        </PreviewCard>
        <PreviewCard title="渐变" source="Kokonut UI">
          <div className="flex flex-wrap gap-2">
            <GradientButton>翠绿</GradientButton>
            <GradientButton variant="purple">紫色</GradientButton>
            <GradientButton variant="orange">橙色</GradientButton>
          </div>
        </PreviewCard>
        <PreviewCard title="按住确认" source="Kokonut UI">
          <HoldButton onHoldComplete={() => setPaid(true)}>
            {paid ? "已确认" : "按住以确认"}
          </HoldButton>
        </PreviewCard>
        <PreviewCard title="粒子按钮" source="Kokonut UI">
          <ParticleButton
            onClick={() => new Promise((resolve) => window.setTimeout(resolve, 600))}
          >
            保存
          </ParticleButton>
        </PreviewCard>
        <PreviewCard title="撕下" source="Kokonut UI">
          <TearButton label="作废这张草稿" />
        </PreviewCard>
        <PreviewCard title="订阅铃" source="Kokonut UI">
          <BellButton />
        </PreviewCard>
        <PreviewCard title="磁吸" source="React Bits">
          <Magnet>
            <Button variant="outline">靠近试试</Button>
          </Magnet>
        </PreviewCard>
        <PreviewCard title="点击火花" source="React Bits">
          <ClickSpark>
            <Button>点出火花</Button>
          </ClickSpark>
        </PreviewCard>
        <PreviewCard title="星光边" source="React Bits">
          <StarBorder>绕一圈光</StarBorder>
        </PreviewCard>
        <PreviewCard title="吸引粒子" source="Kokonut UI">
          <AttractButton>靠近</AttractButton>
        </PreviewCard>
        <PreviewCard title="拉绳开关" source="Kokonut UI">
          <PullCord label="夜间模式" />
        </PreviewCard>
        <PreviewCard title="主题开关" source="Kokonut UI">
          <SwitchButton />
        </PreviewCard>
      
    </>
  )
}

export function TextSection() {
  return (
    <>
      
        <PreviewCard title="模糊入场" source="React Bits · BlurText">
          <BlurText text="句子从模糊里站出来" className="text-2xl font-medium" />
        </PreviewCard>
        <PreviewCard title="真聚焦" source="React Bits">
          <TrueFocus sentence="看清每一个词" />
        </PreviewCard>
        <PreviewCard title="扫光字" source="React Bits">
          <ShinyText text="光从字上走过去" className="text-2xl font-medium" />
        </PreviewCard>
        <PreviewCard title="渐变字" source="React Bits">
          <GradientText className="text-2xl font-medium">颜色在句子里流动</GradientText>
        </PreviewCard>
        <PreviewCard title="解密" source="React Bits">
          <DecryptedText text="把乱码还原成这句话" className="text-xl" />
        </PreviewCard>
        <PreviewCard title="故障" source="React Bits">
          <GlitchText className="text-3xl font-medium">故障一下</GlitchText>
        </PreviewCard>
        <PreviewCard title="轮换" source="React Bits">
          <div className="text-2xl font-medium">
            <RotatingText texts={words} />
          </div>
        </PreviewCard>
        <PreviewCard title="环形字" source="React Bits">
          <CircularText text="组件陈列 · 本地预览 · " size={140} />
        </PreviewCard>
        <PreviewCard title="数字滚入" source="React Bits · CountUp">
          <CountUp to={12840} className="text-4xl font-medium tabular-nums" />
        </PreviewCard>
        <PreviewCard title="翻牌数字" source="React Bits · Counter">
          <Counter value={2480} className="text-4xl font-medium" />
        </PreviewCard>
        <PreviewCard title="滑动数字" source="Motion Primitives">
          <SlidingNumber value={864} />
        </PreviewCard>
        <PreviewCard title="打字" source="Magic UI">
          <TypingAnimation className="text-xl font-medium">正在把组件装进这页</TypingAnimation>
        </PreviewCard>
        <PreviewCard title="换词" source="Magic UI">
          <WordRotate words={words} className="text-2xl font-medium" />
        </PreviewCard>
        <PreviewCard title="变形" source="Magic UI">
          <MorphingText texts={["柱状图", "桑基图", "和弦图"]} className="text-3xl" />
        </PreviewCard>
        <PreviewCard title="极光字" source="Magic UI">
          <AuroraText className="text-3xl font-medium">极光从字里透出来</AuroraText>
        </PreviewCard>
        <PreviewCard title="乱序还原" source="Magic UI">
          <HyperText className="text-2xl font-medium">HYPER TEXT</HyperText>
        </PreviewCard>
        <PreviewCard title="火花字" source="Magic UI">
          <SparklesText className="text-2xl">带一点火星</SparklesText>
        </PreviewCard>
        <PreviewCard title="渐变流动" source="Magic UI">
          <AnimatedGradientText>跟着光标读完这一行</AnimatedGradientText>
        </PreviewCard>
        <PreviewCard title="逐段出现" source="Magic UI">
          <TextAnimate by="word">把词一个一个放上来</TextAnimate>
        </PreviewCard>
        <PreviewCard title="循环句子" source="Motion Primitives">
          <TextLoop className="text-xl font-medium">
            <span>先看按钮</span>
            <span>再看图表</span>
            <span>最后决定留哪套</span>
          </TextLoop>
        </PreviewCard>
        <PreviewCard title="翻板字" source="Kokonut UI">
          <SplitFlapText words={["现在登机", "12 号门", "准点", "最后召集"]} />
        </PreviewCard>
        <PreviewCard title="打字机" source="Kokonut UI">
          <TypewriterTitle
            sequences={[
              { text: "把词典里的图都摆出来" },
              { text: "再看哪一张顺眼" },
            ]}
          />
        </PreviewCard>
        <PreviewCard title="故障字" source="Kokonut UI">
          <KokonutGlitch text="再故障一次" className="text-3xl font-medium" />
        </PreviewCard>
      
    </>
  )
}

export function SurfaceSection() {
  return (
    <>
      
        <PreviewCard title="跟随光标的卡片" source="Magic UI · Magic Card">
          <MagicCard className="rounded-xl border p-6">
            <p className="text-sm text-muted-foreground">把鼠标移到卡片上</p>
            <p className="mt-2 text-lg font-medium">光斑跟着走</p>
          </MagicCard>
        </PreviewCard>
        <PreviewCard title="霓虹边" source="Magic UI">
          <NeonGradientCard className="p-6">
            <p className="text-lg font-medium">一圈霓虹</p>
          </NeonGradientCard>
        </PreviewCard>
        <PreviewCard title="聚光" source="React Bits">
          <SpotlightCard className="rounded-xl border p-6">
            <p className="text-lg font-medium">聚光灯只照鼠标底下</p>
          </SpotlightCard>
        </PreviewCard>
        <PreviewCard title="像素" source="React Bits">
          <PixelCard className="h-40 rounded-xl border" theme="light">
            <div className="flex h-40 items-center justify-center text-sm">悬停看像素</div>
          </PixelCard>
        </PreviewCard>
        <PreviewCard title="倾斜" source="React Bits">
          <TiltedCard
            imageSrc={hero}
            altText="示例封面"
            captionText="倾斜卡片"
            containerHeight="220px"
            imageHeight="220px"
          />
        </PreviewCard>
        <PreviewCard title="流星" source="Magic UI">
          <div className="relative h-40 w-full overflow-hidden rounded-xl border">
            <Meteors number={12} />
            <p className="relative p-6 text-sm">背景流星，不挡内容</p>
          </div>
        </PreviewCard>
        <PreviewCard title="透视网格" source="Magic UI">
          <div className="relative h-40 w-full overflow-hidden rounded-xl border">
            <RetroGrid />
          </div>
        </PreviewCard>
        <PreviewCard title="点阵" source="Magic UI">
          <div className="relative h-40 w-full overflow-hidden rounded-xl border">
            <DotPattern className="opacity-60" />
          </div>
        </PreviewCard>
        <PreviewCard title="轨道" source="Magic UI">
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
        </PreviewCard>
        <PreviewCard title="边线游走" source="Motion Primitives">
          <div className="relative w-full overflow-hidden rounded-xl border p-8">
            <BorderTrail />
            <p className="text-sm">光沿着边走一圈</p>
          </div>
        </PreviewCard>
        <PreviewCard title="无限滑条" source="Motion Primitives">
          <InfiniteSlider gap={12}>
            {words.map((word) => (
              <Badge key={word} variant="secondary">
                {word}
              </Badge>
            ))}
          </InfiniteSlider>
        </PreviewCard>
        <PreviewCard title="终端" source="Magic UI">
          <Terminal>
            <TerminalLine>安装 shadcn chart</TerminalLine>
            <AnimatedSpan>柱状、折线、面积已经就位</AnimatedSpan>
            <TerminalLine>再装 ECharts 的桑基和和弦</TerminalLine>
          </Terminal>
        </PreviewCard>
        <PreviewCard title="通知列表" source="Magic UI">
          <AnimatedList>
            {["新的试用", "一份付费", "一条退回"].map((item) => (
              <div key={item} className="rounded-lg border bg-background px-3 py-2 text-sm">
                {item}
              </div>
            ))}
          </AnimatedList>
        </PreviewCard>
        <PreviewCard title="淡入容器" source="React Bits">
          <FadeContent>
            <p className="text-lg font-medium">滚到这里才出现</p>
          </FadeContent>
        </PreviewCard>
      
    </>
  )
}

export function ProductSection() {
  return (
    <>
      
        <PreviewCard title="命令面板" source="Kokonut UI">
          <ActionSearchBar />
        </PreviewCard>
        <PreviewCard title="模型选择" source="Kokonut UI">
          <AIModelSelector />
        </PreviewCard>
        <PreviewCard title="工具审批" source="Kokonut UI">
          <AIToolApproval />
        </PreviewCard>
        <PreviewCard title="差异审阅" source="Kokonut UI">
          <AIDiffReview />
        </PreviewCard>
        <PreviewCard title="指标卡" source="Kokonut UI">
          <MetricCard />
        </PreviewCard>
        <PreviewCard title="液位" source="Kokonut UI">
          <LiquidGauge />
        </PreviewCard>
        <PreviewCard title="活动环" source="Kokonut UI">
          <AppleActivityCard />
        </PreviewCard>
        <PreviewCard title="可用性" source="Kokonut UI">
          <UptimeCard />
        </PreviewCard>
        <PreviewCard title="空状态" source="Kokonut UI">
          <EmptyState />
        </PreviewCard>
        <PreviewCard title="保存状态" source="Kokonut UI">
          <SaveStatus />
        </PreviewCard>
        <PreviewCard title="部署告警" source="Kokonut UI">
          <InlineAlert />
        </PreviewCard>
        <PreviewCard title="状态岛" source="Kokonut UI">
          <StatusIslandDemo />
        </PreviewCard>
        <PreviewCard title="承诺提示" source="Kokonut UI">
          <PromiseToast />
        </PreviewCard>
        <PreviewCard title="翻转卡片" source="Kokonut UI">
          <CardFlip
            className="h-48"
            front={
              <div className="flex h-full items-center justify-center text-sm">正面 · 点我翻面</div>
            }
            back={
              <div className="flex h-full items-center justify-center text-sm">背面 · 再点一次</div>
            }
          />
        </PreviewCard>
      
    </>
  )
}
