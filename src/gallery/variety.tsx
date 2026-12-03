import { useState } from "react"
import hero from "@/assets/hero.png"
import { FlipButton } from "@/components/animate-ui/buttons/flip"
import { LiquidButton } from "@/components/animate-ui/buttons/liquid"
import { Stat1 } from "@/components/blocks/dashboard/stat/stat-1"
import { Testimonials1 } from "@/components/blocks/marketing/testimonials/testimonials-1"
import Float from "@/components/fancy/blocks/float"
import ScrambleHover from "@/components/fancy/text/scramble-hover"
import TextHighlighter from "@/components/fancy/text/text-highlighter"
import VerticalCutReveal from "@/components/fancy/text/vertical-cut-reveal"
import { Comparison, ComparisonHandle, ComparisonItem } from "@/components/kibo-ui/comparison"
import {
  CreditCard,
  CreditCardChip,
  CreditCardExpiry,
  CreditCardFlipper,
  CreditCardFront,
  CreditCardName,
  CreditCardNumber,
} from "@/components/kibo-ui/credit-card"
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  type Activity,
} from "@/components/kibo-ui/contribution-graph"
import { Dropzone, DropzoneContent, DropzoneEmptyState } from "@/components/kibo-ui/dropzone"
import { Pill, PillStatus } from "@/components/kibo-ui/pill"
import { QRCode } from "@/components/kibo-ui/qr-code"
import { Rating, RatingButton } from "@/components/kibo-ui/rating"
import { RelativeTime } from "@/components/kibo-ui/relative-time"
import { Tags, TagsContent, TagsInput, TagsItem, TagsList, TagsTrigger, TagsValue } from "@/components/kibo-ui/tags"
import AnimatedStepper from "@/components/smoothui/animated-stepper"
import AnimatedTags from "@/components/smoothui/animated-tags"
import FaqsGrid from "@/components/smoothui/faq-1"
import PricingSimple from "@/components/smoothui/pricing-1"
import StatsGrid from "@/components/smoothui/stats-1"
import TestimonialsSimple from "@/components/smoothui/testimonials-1"
import { PinContainer } from "@/components/ui/3d-pin"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar"
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials"
import { AvatarCircles } from "@/components/ui/avatar-circles"
import { BellIcon } from "@/components/ui/bell"
import { BlurInText } from "@/components/ui/blur-in-text"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { CheckIcon } from "@/components/ui/check"
import { CodeComparison } from "@/components/ui/code-comparison"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { DirectionAwareTabs } from "@/components/ui/direction-aware-tabs"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import FamilyButton from "@/components/ui/family-button"
import { File, Folder, Tree } from "@/components/ui/file-tree"
import { FlipWords } from "@/components/ui/flip-words"
import { HeartIcon } from "@/components/ui/heart"
import { Highlighter } from "@/components/ui/highlighter"
import HolographicCard from "@/components/ui/holographic-card"
import { ImageComparison, ImageComparisonImage, ImageComparisonSlider } from "@/components/ui/image-comparison"
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Kbd } from "@/components/ui/kbd"
import { LetterPullUpText } from "@/components/ui/letter-pull-up-text"
import LiveButton from "@/components/ui/live-button"
import { Magnetic } from "@/components/ui/magnetic"
import MinimalCard from "@/components/ui/minimal-card"
import { Button as MovingBorderButton } from "@/components/ui/moving-border"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress, ProgressValue } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Safari } from "@/components/ui/safari"
import { SearchIcon } from "@/components/ui/search"
import { ShineBorder } from "@/components/ui/shine-border"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { SparklesIcon } from "@/components/ui/sparkles"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { TextureButton } from "@/components/ui/texture-button"
import { Timeline } from "@/components/ui/timeline"
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import ToolbarExpandable from "@/components/ui/toolbar-expandable"
import { WavyText } from "@/components/ui/wavy-text"
import { PreviewCard } from "@/gallery/frame"

const quotes = [
  { quote: "控件要能改，不要锁在包里。", name: "shadcn", title: "界面底子" },
  { quote: "动效只留一个记忆点。", name: "Magic UI", title: "营销动效" },
  { quote: "看板、评分、上传是产品里才用的。", name: "Kibo UI", title: "应用组件" },
]

const activities: Activity[] = Array.from({ length: 90 }, (_, index) => {
  const day = new Date("2026-09-01T00:00:00Z")
  day.setUTCDate(day.getUTCDate() + index)
  const count = (index * 3) % 5
  return {
    date: day.toISOString().slice(0, 10),
    count,
    level: count,
  }
})

function SkeletonSwitch() {
  const [ready, setReady] = useState(false)
  return (
    <div>
      <Button size="sm" variant="outline" onClick={() => setReady((value) => !value)}>{ready ? "看骨架" : "加载完成"}</Button>
      <div className="mt-3">
        {ready ? <p className="text-sm">告警已经到齐，共 18 条。</p> : <Skeleton className="h-16 w-full" />}
      </div>
    </div>
  )
}

export function ChromeSection() {
  const [date, setDate] = useState<Date | undefined>(new Date("2026-12-02"))

  return (
    <>
      
        <PreviewCard title="手风琴" source="shadcn">
          <Accordion>
            <AccordionItem value="compare">
              <AccordionTrigger>比较类</AccordionTrigger>
              <AccordionContent>柱状、条形、雷达、分向条形。</AccordionContent>
            </AccordionItem>
            <AccordionItem value="flow">
              <AccordionTrigger>流程类</AccordionTrigger>
              <AccordionContent>桑基、漏斗、流程、和弦。</AccordionContent>
            </AccordionItem>
          </Accordion>
        </PreviewCard>
        <PreviewCard title="提示与空状态" source="shadcn">
          <Alert>
            <AlertTitle>主题已经换过</AlertTitle>
            <AlertDescription>股价图不再使用 oklch，页面不会再被拆掉。</AlertDescription>
          </Alert>
          <Empty className="mt-4 border">
            <EmptyHeader>
              <EmptyTitle>还没有项目</EmptyTitle>
              <EmptyDescription>空状态用来占住空白，而不是留一块白。</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </PreviewCard>
        <PreviewCard title="面包屑、按键、加载" source="shadcn">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#top">陈列</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>界面零件</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
            <span className="text-muted-foreground">打开命令</span>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <Progress value={64} className="w-40">
              <ProgressValue />
            </Progress>
            <Toggle>切换</Toggle>
          </div>
          <div className="mt-4 flex gap-2">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-8 w-40" />
          </div>
        </PreviewCard>
        <PreviewCard title="日历" source="shadcn">
          <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-xl border" />
        </PreviewCard>
        <PreviewCard title="轮播" source="shadcn">
          <Carousel className="w-full">
            <CarouselContent>
              {["Cult UI", "Kibo UI", "Aceternity", "Smooth UI"].map((name) => (
                <CarouselItem key={name}>
                  <Card>
                    <CardContent className="flex h-28 items-center justify-center text-lg font-medium">
                      {name}
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </PreviewCard>
        <PreviewCard title="命令、弹出、抽屉、提示" source="shadcn">
          <Command className="rounded-xl border">
            <CommandInput placeholder="搜索库" />
            <CommandList>
              <CommandEmpty>没有</CommandEmpty>
              <CommandGroup heading="这次新加的">
                <CommandItem>Cult UI</CommandItem>
                <CommandItem>Kibo UI</CommandItem>
                <CommandItem>Fancy Components</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
          <div className="mt-3 flex flex-wrap gap-2">
            <Popover>
              <PopoverTrigger render={<Button variant="outline" size="sm" />}>弹出层</PopoverTrigger>
              <PopoverContent>一段不挡页面的说明。</PopoverContent>
            </Popover>
            <Drawer>
              <DrawerTrigger render={<Button variant="outline" size="sm" />}>抽屉</DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>从边缘滑出来</DrawerTitle>
                  <DrawerDescription>适合手机上的次级操作。</DrawerDescription>
                </DrawerHeader>
              </DrawerContent>
            </Drawer>
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" size="sm" />}>悬停</TooltipTrigger>
              <TooltipContent>短说明</TooltipContent>
            </Tooltip>
          </div>
        </PreviewCard>
        <PreviewCard title="验证码、单选、滑杆、分页" source="shadcn">
          <InputOTP maxLength={4}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
          <RadioGroup defaultValue="cult" className="mt-4">
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="cult" /> Cult
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem value="kibo" /> Kibo
            </label>
          </RadioGroup>
          <Slider defaultValue={[36]} className="mt-4" />
          <Pagination className="mt-4">
            <PaginationContent>
              <PaginationItem><PaginationPrevious href="#chrome" /></PaginationItem>
              <PaginationItem><PaginationLink href="#chrome" isActive onClick={(event) => event.preventDefault()}>1</PaginationLink></PaginationItem>
              <PaginationItem><PaginationNext href="#chrome" onClick={(event) => event.preventDefault()} /></PaginationItem>
            </PaginationContent>
          </Pagination>
        </PreviewCard>
        <PreviewCard title="上传统计" source="Pace UI">
          <Stat1 title="本周试用" value="1,284" changeValue="+12%" />
        </PreviewCard>
        <PreviewCard title="骨架" source="shadcn">
          <SkeletonSwitch />
        </PreviewCard>
        <PreviewCard title="头像组" source="shadcn">
          <AvatarCircles
            avatarUrls={[
              { imageUrl: hero, profileUrl: "#chrome" },
              { imageUrl: hero, profileUrl: "#chrome" },
              { imageUrl: hero, profileUrl: "#chrome" },
            ]}
          />
        </PreviewCard>
        <PreviewCard title="滑杆" source="shadcn">
          <Slider defaultValue={[40]} />
        </PreviewCard>
      
    </>
  )
}

export function LibrariesSection() {
  return (
    <>
      
        <PreviewCard title="纹理、液体、翻面、家庭按钮" source="Cult / Animate UI">
          <div className="flex flex-wrap items-center gap-3">
            <TextureButton>纹理</TextureButton>
            <TextureButton variant="secondary">次要</TextureButton>
            <LiquidButton>液体</LiquidButton>
            <FlipButton>翻面</FlipButton>
            <MovingBorderButton>游走边框</MovingBorderButton>
            <LiveButton text="直播" url="#libraries" />
          </div>
          <div className="mt-4">
            <FamilyButton>
              <span className="text-sm">展开</span>
            </FamilyButton>
          </div>
        </PreviewCard>
        <PreviewCard title="动画图标" source="Lucide Animated">
          <div className="flex items-center gap-4 text-foreground">
            <BellIcon />
            <HeartIcon />
            <CheckIcon />
            <SearchIcon />
            <SparklesIcon />
          </div>
        </PreviewCard>
        <PreviewCard title="评分、标签、相对时间" source="Kibo UI">
          <Rating defaultValue={4}>
            {Array.from({ length: 5 }, (_, index) => (
              <RatingButton key={index} />
            ))}
          </Rating>
          <div className="mt-3 flex flex-wrap gap-2">
            <Pill>设计<PillStatus>在线</PillStatus></Pill>
            <Pill>工程</Pill>
          </div>
          <Tags className="mt-3">
            <TagsTrigger>
              <TagsValue>标签</TagsValue>
            </TagsTrigger>
            <TagsContent>
              <TagsInput placeholder="搜索" />
              <TagsList>
                <TagsItem value="柱状图">柱状图</TagsItem>
                <TagsItem value="桑基图">桑基图</TagsItem>
              </TagsList>
            </TagsContent>
          </Tags>
          <AnimatedTags className="mt-3" />
          <RelativeTime className="mt-3 text-sm text-muted-foreground" defaultTime={new Date("2026-11-28")} />
        </PreviewCard>
        <PreviewCard title="信用卡和二维码" source="Kibo UI">
          <CreditCard className="max-w-sm">
            <CreditCardFlipper>
              <CreditCardFront>
                <CreditCardChip />
                <CreditCardName>王汀</CreditCardName>
                <CreditCardNumber>4242424242424242</CreditCardNumber>
                <CreditCardExpiry>12/28</CreditCardExpiry>
              </CreditCardFront>
            </CreditCardFlipper>
          </CreditCard>
          <QRCode className="mt-4 size-28" data="https://127.0.0.1:5173" />
        </PreviewCard>
        <PreviewCard title="上传" source="Kibo UI">
          <Dropzone
            onDrop={(next) => {
              void next
            }}
          >
            <DropzoneEmptyState />
            <DropzoneContent />
          </Dropzone>
        </PreviewCard>
        <PreviewCard title="贡献图" source="Kibo UI">
          <ContributionGraph data={activities}>
            <ContributionGraphCalendar>
              {({ activity, dayIndex, weekIndex }) => (
                <ContributionGraphBlock
                  activity={activity}
                  dayIndex={dayIndex}
                  weekIndex={weekIndex}
                />
              )}
            </ContributionGraphCalendar>
          </ContributionGraph>
        </PreviewCard>
        <PreviewCard title="对比滑块" source="Motion Primitives">
          <ImageComparison className="aspect-video overflow-hidden rounded-xl border">
            <ImageComparisonImage src={hero} alt="左" position="left" />
            <ImageComparisonImage src={hero} alt="右" position="right" className="grayscale" />
            <ImageComparisonSlider className="bg-foreground" />
          </ImageComparison>
        </PreviewCard>
        <PreviewCard title="Kibo 对比" source="Kibo UI">
          <Comparison className="aspect-video">
            <ComparisonItem position="left">
              <img src={hero} alt="左" className="size-full object-cover" />
            </ComparisonItem>
            <ComparisonItem position="right">
              <img src={hero} alt="右" className="size-full object-cover grayscale" />
            </ComparisonItem>
            <ComparisonHandle />
          </Comparison>
        </PreviewCard>
        <PreviewCard title="步骤" source="Smooth UI">
          <AnimatedStepper
            steps={[
              { label: "选库" },
              { label: "拉源码" },
              { label: "摆出来" },
            ]}
            defaultStep={1}
          />
        </PreviewCard>
        <PreviewCard title="乱序、高亮、切开、漂浮" source="Fancy Components">
          <ScrambleHover text="把鼠标放上来" className="text-xl" />
          <p className="mt-3 text-lg">
            <TextHighlighter>这一句会被划出来</TextHighlighter>
          </p>
          <VerticalCutReveal containerClassName="mt-3 text-xl">从中间切开出现</VerticalCutReveal>
          <Float className="mt-6">
            <MinimalCard className="w-40 p-4 text-sm">漂着的卡片</MinimalCard>
          </Float>
        </PreviewCard>
        <PreviewCard title="模糊、拉起、波浪、生成" source="Eldora / Aceternity">
          <BlurInText text="先模糊再清楚" className="text-2xl" />
          <LetterPullUpText text="字母拉上来" className="text-2xl" />
          <WavyText text="波浪" className="text-2xl" />
          <TextGenerateEffect words="句子一个词一个词长出来" />
          <FlipWords words={["柱状图", "桑基图", "和弦图"]} className="text-2xl" />
        </PreviewCard>
        <PreviewCard title="3D 钉和全息卡" source="Aceternity / Eldora">
          <PinContainer title="打开词典" href="#charts">
            <div className="flex h-32 w-48 items-center justify-center text-sm">图表词典</div>
          </PinContainer>
          <HolographicCard
            imageSrc={hero}
            width={280}
            height={160}
            topText="全息"
            bottomText="Eldora"
          />
        </PreviewCard>
        <PreviewCard title="磁吸和游走卡片" source="Motion / Aceternity">
          <Magnetic>
            <Button variant="outline">靠近我</Button>
          </Magnetic>
          <InfiniteMovingCards items={quotes} className="mt-4" />
        </PreviewCard>
        <PreviewCard title="时间线" source="Aceternity">
          <Timeline
            data={[
              { title: "shadcn", content: <p>按钮、表单、登录。</p> },
              { title: "Kibo", content: <p>评分、上传、信用卡。</p> },
              { title: "词典", content: <p>二十张图。</p> },
            ]}
          />
        </PreviewCard>
        <PreviewCard title="评价轮换" source="Aceternity">
          <AnimatedTestimonials
            testimonials={[
              { quote: "纹理按钮更像实物。", name: "Cult", designation: "按钮", src: hero },
              { quote: "贡献图适合活跃度。", name: "Kibo", designation: "数据", src: hero },
            ]}
          />
        </PreviewCard>
        <PreviewCard title="浏览器框和圆形进度" source="Magic UI">
          <Safari url="127.0.0.1:5173" imageSrc={hero} className="w-full" />
          <div className="mt-4 flex items-center gap-4">
            <AnimatedCircularProgressBar value={72} gaugePrimaryColor="var(--foreground)" gaugeSecondaryColor="var(--muted)" />
            <AvatarCircles
              numPeople={12}
              avatarUrls={[
                { imageUrl: hero, profileUrl: "#libraries" },
                { imageUrl: hero, profileUrl: "#libraries" },
                { imageUrl: hero, profileUrl: "#libraries" },
              ]}
            />
          </div>
          <p className="mt-3">
            <Highlighter>划重点的一句</Highlighter>
          </p>
        </PreviewCard>
        <PreviewCard title="代码对比和光边" source="Magic UI">
          <div className="relative overflow-hidden rounded-xl">
            <ShineBorder />
            <CodeComparison
              beforeCode={'color: oklch(0.55 0 0)'}
              afterCode={'color: rgb(120, 120, 120)'}
              language="css"
              filename="theme.css"
              lightTheme="github-light"
              darkTheme="github-dark"
            />
          </div>
        </PreviewCard>
        <PreviewCard title="文件树" source="Magic UI">
          <Tree className="h-48" initialExpandedItems={["src"]}>
            <Folder value="src" element="src">
              <Folder value="gallery" element="gallery">
                <File value="variety">variety.tsx</File>
              </Folder>
              <File value="app">App.tsx</File>
            </Folder>
          </Tree>
        </PreviewCard>
        <PreviewCard title="方向标签" source="Cult UI">
          <DirectionAwareTabs
            tabs={[
              { id: 1, label: "比较", content: <p className="p-4 text-sm">柱状和雷达。</p> },
              { id: 2, label: "流程", content: <p className="p-4 text-sm">桑基和漏斗。</p> },
            ]}
          />
        </PreviewCard>
        <PreviewCard title="工具条" source="Motion Primitives">
          <div className="relative h-40">
            <ToolbarExpandable />
          </div>
        </PreviewCard>
      
      
        <PreviewCard title="定价" source="Smooth UI">
          <PricingSimple />
        </PreviewCard>
        <PreviewCard title="问答" source="Smooth UI">
          <FaqsGrid />
        </PreviewCard>
        <PreviewCard title="数字" source="Smooth UI">
          <StatsGrid />
        </PreviewCard>
        <PreviewCard title="评价墙" source="Smooth UI">
          <TestimonialsSimple />
        </PreviewCard>
        <PreviewCard title="另一面评价" source="Pace UI">
          <Testimonials1 />
        </PreviewCard>
      
    </>
  )
}
