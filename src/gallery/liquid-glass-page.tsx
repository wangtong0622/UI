/**
 * Liquid Glass 组件页
 *
 * 来源：https://github.com/bilalgursen/liquid-glass（5,640 star，MIT）
 * 上游文档：https://liquid-glass-interface.pages.dev
 *
 * 这批组件用 WebGL2 真渲染——每块玻璃都是一个折射透镜，
 * 边缘会弯折背后的内容，交互带弹簧物理。
 * 所以每张卡都配了彩色渐变背景：背后没东西，玻璃就看不见。
 *
 * 注意 index.ts 只导出了 11 个成员，下面大多数组件要按文件路径单独 import。
 */

import { useState } from "react"
import { PreviewCard, GalleryPage } from "@/gallery/frame"
import {
  GlassButton,
  GlassActionButton,
  GlassTabs,
  GlassBadge,
  GlassSlideToConfirm,
  GlassCard,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
} from "@/components/liquid-glass"
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from "@/components/liquid-glass/glass-dialog"
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuSeparator } from "@/components/liquid-glass/glass-dropdown-menu"
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription } from "@/components/liquid-glass/glass-popover"
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuShortcut } from "@/components/liquid-glass/glass-menu"
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from "@/components/liquid-glass/glass-accordion"
import GlassInput from "@/components/liquid-glass/glass-input"
import GlassSearch from "@/components/liquid-glass/glass-search"
import GlassSelect from "@/components/liquid-glass/glass-select"
import GlassCarousel, { GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselPrevious, GlassCarouselNext } from "@/components/liquid-glass/glass-carousel"
import GlassDateReel from "@/components/liquid-glass/glass-date-reel"
import Checkbox from "@/components/liquid-glass/controls/Checkbox"
import Switch from "@/components/liquid-glass/controls/Switch"
import RangeSlider from "@/components/liquid-glass/controls/RangeSlider"

/** 玻璃必须有东西可折射，所以统一给一层彩色底 */
const TONES = {
  indigo: "bg-[linear-gradient(135deg,#312e81_0%,#4f46e5_40%,#0e7490_100%)]",
  violet: "bg-[linear-gradient(135deg,#4c1d95_0%,#7c3aed_45%,#db2777_100%)]",
  teal: "bg-[linear-gradient(135deg,#134e4a_0%,#0d9488_45%,#0284c7_100%)]",
  amber: "bg-[linear-gradient(135deg,#78350f_0%,#eab308_45%,#be123c_100%)]",
  slate: "bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_45%,#475569_100%)]",
  rose: "bg-[linear-gradient(135deg,#4c0519_0%,#be123c_45%,#7c2d12_100%)]",
  deep: "bg-[linear-gradient(135deg,#020617_0%,#1e1b4b_40%,#0f766e_100%)]",
} as const

type Tone = keyof typeof TONES

function Stage({
  tone = "indigo",
  children,
  className = "",
}: {
  tone?: Tone
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`relative flex w-full items-center justify-center overflow-hidden rounded-lg p-5 ${TONES[tone]} ${className}`}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-8 -top-8 size-32 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute -bottom-10 right-4 size-36 rounded-full bg-white/12 blur-3xl" />
      </div>
      <div className="relative flex flex-wrap items-center justify-center gap-3">{children}</div>
    </div>
  )
}

/** 分段切换要受控 */
function TabsDemo() {
  const [v, setV] = useState<"week" | "month">("week")
  return (
    <GlassTabs
      aria-label="时间范围"
      options={[
        { value: "week", label: "周" },
        { value: "month", label: "月" },
      ]}
      value={v}
      onValueChange={setV}
    />
  )
}

/** 滑块 / 开关 / 勾选要受控 */
function ControlsDemo() {
  const [on, setOn] = useState(true)
  const [checked, setChecked] = useState(true)
  const [r, setR] = useState(64)
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Switch checked={on} onChange={setOn} label="启用通知" description="有新告警时推送到手机" />
      <Checkbox checked={checked} onChange={setChecked} label="同意服务条款" />
      <RangeSlider value={r} onChange={setR} min={0} max={100} step={1} label="音量" />
    </div>
  )
}

export function LiquidGlassPage() {
  return (
    <GalleryPage
      id="liquid-glass"
      kicker="控件"
      title="Liquid Glass"
      note="WebGL2 真折射玻璃控件（上游 bilalgursen/liquid-glass，MIT）。每个按钮/开关/滑块都是一块弯折背景的透镜，交互动效来自弹簧物理。引擎原样保留，没有改写。复合组件（对话框/菜单等）要点击触发器才会展开。"
      batch={16}
    >
      {/* ══════ 核心动作 7 个 ══════ */}
      <PreviewCard group="核心动作" title="玻璃按钮" source="press · 按压隆起，拖动会拉伸回弹" previewClassName="p-0" fullWidth>
        <Stage tone="indigo">
          <GlassButton>开始使用</GlassButton>
          <GlassButton material="tinted" className="bg-sky-500 text-white">保存</GlassButton>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃动作按钮" source="merge · 箭头是一颗玻璃珠，按下融进本体" previewClassName="p-0" fullWidth>
        <Stage tone="violet">
          <GlassActionButton
            pendingLabel="部署中…"
            successLabel="已部署 ✓"
            onAction={() => new Promise((r) => setTimeout(r, 1400))}
          >
            部署
          </GlassActionButton>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃分段切换" source="travel · 选中项是一枚滑行的透镜" previewClassName="p-0" fullWidth>
        <Stage tone="teal">
          <TabsDemo />
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃徽标" source="flow · 文字在玻璃里流动" previewClassName="p-0" fullWidth>
        <Stage tone="amber">
          <GlassBadge>实时 · 同步中</GlassBadge>
          <GlassBadge dotColor="#34d399">全部正常</GlassBadge>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃滑动确认" source="drag · 拖到底确认，中途松手弹回" previewClassName="p-0" fullWidth>
        <Stage tone="rose">
          <GlassSlideToConfirm
            pendingLabel="发送中…"
            successLabel="已发送 ✓"
            onConfirm={() => new Promise((r) => setTimeout(r, 1200))}
          >
            滑动发送 ¥240
          </GlassSlideToConfirm>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃卡片" source="hold · 边缘弯折滑过身后的内容" previewClassName="p-0" fullWidth>
        <Stage tone="slate" className="h-56">
          <GlassCard className="flex size-44 flex-col justify-between p-4 text-white">
            <div>
              <p className="text-[13px] font-semibold">杭州</p>
              <p className="mt-0.5 text-[40px] font-light leading-none tracking-[-0.04em]">21°</p>
            </div>
            <div className="text-[12px] font-semibold leading-snug">
              <p>多云</p>
              <p className="opacity-60">高 25° 低 16°</p>
            </div>
          </GlassCard>
        </Stage>
      </PreviewCard>

      <PreviewCard group="核心动作" title="玻璃按钮组" source="share · 相关动作共用一块玻璃" previewClassName="p-0" fullWidth>
        <Stage tone="indigo">
          <GlassButtonGroup>
            <GlassButtonGroupText>导出</GlassButtonGroupText>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem>PDF</GlassButtonGroupItem>
            <GlassButtonGroupItem>CSV</GlassButtonGroupItem>
          </GlassButtonGroup>
        </Stage>
      </PreviewCard>

      {/* ══════ 浮层 6 个 ══════ */}
      <PreviewCard group="浮层" title="玻璃对话框" source="rise · 整页玻璃升起，背景变暗等待（点按钮）" previewClassName="p-0" fullWidth>
        <Stage tone="slate">
          <GlassDialog>
            <GlassDialogTrigger>打开对话框</GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogTitle>确认提交</GlassDialogTitle>
              <GlassDialogDescription>
                对话框从下方升起，背后的页面变暗等待。这是一整块磨砂玻璃。
              </GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose>取消</GlassDialogClose>
                <GlassDialogClose variant="solid">确定</GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </Stage>
      </PreviewCard>

      <PreviewCard group="浮层" title="玻璃下拉菜单" source="open · 从按钮里胀出来的一整块玻璃" previewClassName="p-0" fullWidth>
        <Stage tone="violet">
          <GlassDropdownMenu>
            <GlassDropdownMenuTrigger>更多操作 ▾</GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent>
              <GlassDropdownMenuItem>重命名</GlassDropdownMenuItem>
              <GlassDropdownMenuItem>复制链接</GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem>移到回收站</GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
        </Stage>
      </PreviewCard>

      <PreviewCard group="浮层" title="玻璃气泡" source="unfold · 按钮就地展开成小面板" previewClassName="p-0" fullWidth>
        <Stage tone="teal">
          <GlassPopover>
            <GlassPopoverTrigger>查看详情</GlassPopoverTrigger>
            <GlassPopoverContent>
              <GlassPopoverTitle>实时吞吐</GlassPopoverTitle>
              <GlassPopoverDescription>
                当前 1,842 req/s，p95 延迟 48ms。展开时玻璃边缘会弯折背后的背景。
              </GlassPopoverDescription>
            </GlassPopoverContent>
          </GlassPopover>
        </Stage>
      </PreviewCard>

      <PreviewCard group="浮层" title="玻璃菜单" source="grow · 按钮长成菜单，支持快捷键" previewClassName="p-0" fullWidth>
        <Stage tone="amber">
          <GlassMenu>
            <GlassMenuTrigger>文件 ▾</GlassMenuTrigger>
            <GlassMenuContent>
              <GlassMenuItem>
                新建文件 <GlassMenuShortcut>⌘N</GlassMenuShortcut>
              </GlassMenuItem>
              <GlassMenuItem>
                打开 <GlassMenuShortcut>⌘O</GlassMenuShortcut>
              </GlassMenuItem>
              <GlassMenuSeparator />
              <GlassMenuItem>
                保存 <GlassMenuShortcut>⌘S</GlassMenuShortcut>
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </Stage>
      </PreviewCard>

      <PreviewCard group="浮层" title="玻璃手风琴" source="part · 玻璃块分开让一块展开" previewClassName="p-0" fullWidth>
        <Stage tone="rose">
          <GlassAccordion className="w-72">
            <GlassAccordionList>
              <GlassAccordionItem>
                <GlassAccordionTrigger>需要预约吗？</GlassAccordionTrigger>
                <GlassAccordionContent>不需要，直接来就行。</GlassAccordionContent>
              </GlassAccordionItem>
              <GlassAccordionItem>
                <GlassAccordionTrigger>可以退款吗？</GlassAccordionTrigger>
                <GlassAccordionContent>24 小时内可全额退款。</GlassAccordionContent>
              </GlassAccordionItem>
            </GlassAccordionList>
          </GlassAccordion>
        </Stage>
      </PreviewCard>

      <PreviewCard group="浮层" title="玻璃轻提示" source="arrive · 页面朝它倾身，涟漪扩散" previewClassName="p-0" fullWidth>
        <Stage tone="indigo">
          <div className="text-center">
            <p className="mb-2 text-[11px] text-white/70">
              Toaster 要挂到应用根节点才能弹出，这里只放触发按钮
            </p>
            <GlassButton>触发提示</GlassButton>
          </div>
        </Stage>
      </PreviewCard>

      {/* ══════ 表单 7 个 ══════ */}
      <PreviewCard group="表单" title="玻璃输入框" source="尾部有一颗会 pinch 掉的玻璃珠" previewClassName="p-0" fullWidth>
        <Stage tone="teal">
          <div className="w-full max-w-xs">
            <GlassInput placeholder="输入邮箱" start="@" end=".com" />
          </div>
        </Stage>
      </PreviewCard>

      <PreviewCard group="表单" title="玻璃搜索" source="分层搜索：每层一个玻璃珠，可切换范围" previewClassName="p-0" fullWidth>
        <Stage tone="violet">
          <div className="w-full max-w-xs">
            <GlassSearch
              label="搜索"
              placeholder="搜索文档或组件"
              layers={[
                {
                  value: "docs",
                  label: "文档",
                  icon: <span className="text-[10px]">📄</span>,
                  items: [
                    { value: "d1", label: "快速开始", description: "5 分钟跑起来" },
                    { value: "d2", label: "组件列表", description: "20 个玻璃控件" },
                  ],
                },
                {
                  value: "code",
                  label: "代码",
                  icon: <span className="text-[10px]">{ }</span>,
                  items: [
                    { value: "c1", label: "glass-button.tsx", description: "按压隆起" },
                    { value: "c2", label: "engine.ts", description: "WebGL2 引擎" },
                  ],
                },
              ]}
            />
          </div>
        </Stage>
      </PreviewCard>

      <PreviewCard group="表单" title="玻璃选择器" source="选项列表是控制本身延展出的同一块玻璃" previewClassName="p-0" fullWidth>
        <Stage tone="amber">
          <div className="w-full max-w-xs">
            <GlassSelect
              label="区域"
              defaultValue="east"
              options={[
                { value: "east", label: "华东" },
                { value: "south", label: "华南" },
                { value: "north", label: "华北" },
                { value: "west", label: "西南" },
              ]}
            />
          </div>
        </Stage>
      </PreviewCard>

      <PreviewCard group="表单" title="玻璃日期滚轮" source="spin · 鼓轮式，轻拨滑行落定" previewClassName="p-0" fullWidth>
        <Stage tone="deep" className="min-h-56">
          <GlassDateReel mode="time" defaultValue="09:00" />
        </Stage>
      </PreviewCard>

      <PreviewCard group="表单" title="玻璃开关 / 勾选 / 滑杆" source="滑块轨道和开关柄都是折射玻璃" previewClassName="p-0" fullWidth>
        <Stage tone="slate" className="min-h-52">
          <ControlsDemo />
        </Stage>
      </PreviewCard>

      {/* ══════ 轮播 ══════ */}
      <PreviewCard group="轮播" title="玻璃轮播" source="幻灯片横向滑行，两侧有玻璃控制条" previewClassName="p-0" fullWidth>
        <Stage tone="violet" className="h-64">
          <div className="w-full">
            <GlassCarousel >
              <GlassCarouselSlides>
                {["A", "B", "C"].map((k, i) => (
                  <GlassCarouselItem key={k}>
                    <div className={`flex h-40 w-56 items-center justify-center rounded-xl text-2xl font-semibold text-white ${
                      ["bg-indigo-500/40", "bg-teal-500/40", "bg-rose-500/40"][i]
                    }`}>
                      幻灯片 {k}
                    </div>
                  </GlassCarouselItem>
                ))}
              </GlassCarouselSlides>
              <GlassCarouselControls>
                <GlassCarouselPrevious />
                <GlassCarouselIndicators />
                <GlassCarouselNext />
              </GlassCarouselControls>
            </GlassCarousel>
          </div>
        </Stage>
      </PreviewCard>
    </GalleryPage>
  )
}
