import { useCallback, useState } from "react"
import { CheckIcon, ClipboardIcon, CodeIcon, ExpandIcon, LinkIcon, MoonIcon, SunIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { componentName, getSource, getSourceByName, pathOfName, usageFor, usageSnippet } from "@/gallery/harvest-code"

export type CardActionProps = {
  title: string
  code?: string
  path?: string
  harvestItem?: Parameters<typeof usageSnippet>[0]
  dark: boolean
  onToggleDark: () => void
  lockedDark?: boolean
  onExpand: () => void
}

/** 卡片底部操作栏：底色 / 复制用法 / 复制源码 / 全屏 */
export function CardActions({
  title,
  harvestItem,
  code,
  path,
  dark,
  onToggleDark,
  lockedDark,
  onExpand,
}: CardActionProps) {
  const [copied, setCopied] = useState<"" | "usage" | "source" | "link">("")

  const copy = useCallback(
    async (mode: "usage" | "source" | "link") => {
      try {
        // 复制深链：当前页 + 组件名，别人点开直接定位到这张卡
        if (mode === "link") {
          const pageId = window.location.hash.replace(/^#/, "").split("/")[0] || "button"
          const url = `${window.location.origin}${window.location.pathname}#${pageId}/${encodeURIComponent(title)}`
          await navigator.clipboard.writeText(url)
          setCopied("link")
          window.setTimeout(() => setCopied(""), 1600)
          toast.success("链接已复制")
          return
        }
        let text = ""
        if (harvestItem) {
          const src = await getSource(harvestItem.path)
          const name = componentName(src, harvestItem.id)
          text = mode === "usage" ? usageSnippet(harvestItem, name) : `// ${harvestItem.path}\n${src.trim()}\n`
        } else if (code) {
          const resolved = path ?? pathOfName(code) ?? ""
          const src = await getSourceByName(code)
          if (!src) {
            toast.error(`找不到 ${code} 的源码`)
            return
          }
          const name = componentName(src, code)
          text = mode === "usage" ? usageFor(name, resolved || code) : `// ${resolved || code}\n${src.trim()}\n`
        } else {
          toast.error("这张卡片没绑定组件源码")
          return
        }
        await navigator.clipboard.writeText(text)
        setCopied(mode)
        window.setTimeout(() => setCopied(""), 1600)
        toast.success(mode === "usage" ? "用法已复制" : "源码已复制")
      } catch {
        toast.error("复制失败，浏览器不让读剪贴板")
      }
    },
    [code, harvestItem, path],
  )

  return (
    <div className="flex flex-wrap items-center gap-1.5 p-3">
      {lockedDark ? (
        <span className="rounded-md border px-2 py-1 text-xs text-muted-foreground">左浅右深</span>
      ) : (
        <Button size="sm" variant="outline" className="h-8" onClick={onToggleDark}>
          {dark ? <MoonIcon /> : <SunIcon />}
          {dark ? "深色底" : "浅色底"}
        </Button>
      )}
      <Button size="sm" variant="outline" className="h-8" onClick={() => copy("usage")}>
        {copied === "usage" ? <CheckIcon /> : <ClipboardIcon />}
        复制用法
      </Button>
      <Button size="sm" variant="outline" className="h-8" onClick={() => copy("source")}>
        {copied === "source" ? <CheckIcon /> : <CodeIcon />}
        复制源码
      </Button>
      <Button size="sm" variant="outline" className="h-8" onClick={() => copy("link")}>
        {copied === "link" ? <CheckIcon /> : <LinkIcon />}
        复制链接
      </Button>
      <Button size="sm" variant="outline" className="h-8" onClick={onExpand}>
        <ExpandIcon />
        全屏
      </Button>
    </div>
  )
}
