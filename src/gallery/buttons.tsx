import { useState } from "react"
import { ArrowRightIcon, PlusIcon } from "lucide-react"
import { toast } from "sonner"
import { CossButton } from "@/components/coss/button"
import SlideToConfirm from "@/components/kokonutui/slide-to-confirm"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CosmicButton } from "@/components/ui/cosmic-button"
import FamilyButton from "@/components/ui/family-button"
import LiveButton from "@/components/ui/live-button"
import { MetalButton } from "@/components/ui/metal-button"
import NeumorphButton from "@/components/ui/neumorph-button"
import { ShinyButton } from "@/components/ui/shiny-button"
import { PreviewCard, SplitCards } from "@/gallery/frame"

export function ButtonsSection() {
  const [loading, setLoading] = useState(false)

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <PreviewCard title="shadcn / nova" source="shadcn-ui/ui">
          <div className="flex flex-wrap items-center gap-2">
            <Button>主要</Button>
            <Button variant="secondary">次要</Button>
            <Button variant="outline">描边</Button>
            <Button variant="ghost">幽灵</Button>
            <Button variant="destructive">删除</Button>
            <Button variant="link">链接</Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button size="xs">极小</Button>
            <Button size="sm">小</Button>
            <Button size="lg">
              大号
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button size="icon" aria-label="新建">
              <PlusIcon />
            </Button>
            <Badge>标签</Badge>
            <Badge variant="secondary">次要</Badge>
            <Badge variant="outline">描边</Badge>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button onClick={() => toast.success("已保存到草稿")}>
              弹出提示
            </Button>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                打开对话框
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>发布这张看板</DialogTitle>
                  <DialogDescription>
                    发布后团队里的人都能看到。你可以随时收回。
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button>发布</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                菜单
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>复制链接</DropdownMenuItem>
                <DropdownMenuItem>重命名</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">删除</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </PreviewCard>

        <PreviewCard title="coss ui" source="cosscom/ui · Cal.com">
          <div className="flex flex-wrap items-center gap-2">
            <CossButton>主要</CossButton>
            <CossButton variant="secondary">次要</CossButton>
            <CossButton variant="outline">描边</CossButton>
            <CossButton variant="ghost">幽灵</CossButton>
            <CossButton variant="destructive">删除</CossButton>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <CossButton
              loading={loading}
              onClick={() => {
                setLoading(true)
                window.setTimeout(() => setLoading(false), 900)
              }}
            >
              带加载
            </CossButton>
            <CossButton size="sm" variant="outline">
              小
            </CossButton>
            <CossButton size="lg">大号</CossButton>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            比 nova 多一层内高光和按下时的内阴影，更像成品按钮。源码在
            src/components/coss/button.tsx，加载圈换成了本地图标，避免盖掉
            shadcn 的按钮。
          </p>
        </PreviewCard>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PreviewCard title="扫光按钮" source="Magic UI">
          <ShinyButton>开始使用</ShinyButton>
        </PreviewCard>
        <PreviewCard title="滑动确认" source="Kokonut UI">
          <SlideToConfirm
            className="max-w-sm"
            label="滑动以支付 ¥48.00"
            confirmingLabel="支付中"
            doneLabel="已支付"
            onConfirm={() =>
              new Promise((resolve) => {
                window.setTimeout(resolve, 700)
              })
            }
          />
        </PreviewCard>
      </div>
      <ButtonFeels />
      <LibraryButtons />
    </>
  )
}

function LibraryButtons() {
  // 原来一次只显示一个，现在五个各一张卡
  return (
    <SplitCards
      items={[
        { title: "金属按钮", source: "仓库自带", code: "MetalButton", node: <MetalButton>金属按钮</MetalButton> },
        { title: "新拟态按钮", source: "仓库自带", code: "NeumorphButton", node: <NeumorphButton>按下有弹簧</NeumorphButton> },
        { title: "宇宙边按钮", source: "仓库自带", code: "CosmicButton", node: <CosmicButton as="button" type="button">宇宙边</CosmicButton> },
        { title: "直播按钮", source: "仓库自带", code: "LiveButton", node: <LiveButton text="正在直播" url="#buttons" /> },
        { title: "家庭按钮", source: "仓库自带", code: "FamilyButton", node: <FamilyButton>打开</FamilyButton> },
      ]}
    />
  )
}

function ButtonFeels() {
  const [copied, setCopied] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [saved, setSaved] = useState(false)
  return (
    <PreviewCard title="玻璃、霓虹、果冻、复制" source="Buttonix / GodUI / Animata">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm shadow-lg backdrop-blur">
          玻璃
        </button>
        <button type="button" className="rounded-lg bg-violet-600 px-4 py-2 text-sm text-white shadow-[0_0_18px_rgba(124,58,237,0.7)]">
          霓虹
        </button>
        <button
          type="button"
          className={`rounded-full bg-amber-400 px-4 py-2 text-sm text-black transition-transform ${pressed ? "scale-90" : "hover:scale-105"}`}
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          onPointerLeave={() => setPressed(false)}
        >
          果冻
        </button>
        <button
          type="button"
          className="rounded-lg border bg-card px-4 py-2 text-sm shadow-[0_3px_0_var(--border)] active:translate-y-0.5 active:shadow-none"
        >
          下压
        </button>
        <button
          type="button"
          className="rounded-lg bg-foreground px-4 py-2 text-sm text-background"
          onClick={() => {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 900)
          }}
        >
          {copied ? "已复制" : "复制链接"}
        </button>
        <button
          type="button"
          className="rounded-lg border px-4 py-2 text-sm"
          onClick={() => setSaved((value) => !value)}
        >
          {saved ? "已保存" : "保存"}
        </button>
      </div>
    </PreviewCard>
  )
}
