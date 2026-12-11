/**
 * @gallery form
 * @label 富文本编辑器
 * @source shadcn
 */

/**
 * 轻量富文本编辑器。
 *
 * 用 contentEditable + document.execCommand 而不是引 ProseMirror/Lexical
 * （那几个都在 100KB+，这个只有 3KB）。
 * execCommand 虽然标记为废弃，但所有浏览器都还支持，
 * 对"复制一段带格式的文本"这种需求完全够用。
 */

import * as React from "react"
import { BoldIcon, ItalicIcon, UnderlineIcon, ListIcon, ListOrderedIcon, QuoteIcon, CodeIcon, UndoIcon, RedoIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export interface RichTextEditorProps {
  /** 初始 HTML */
  value?: string
  onChange?: (html: string) => void
  placeholder?: string
  minHeight?: number
  className?: string
}

export function RichTextEditor({
  value = "",
  onChange,
  placeholder = "在这里输入内容…",
  minHeight = 200,
  className,
}: RichTextEditorProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [empty, setEmpty] = React.useState(!value)

  // 初次同步
  React.useEffect(() => {
    if (ref.current && value && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value
      setEmpty(false)
    }
  }, [value])

  const exec = (cmd: string, arg?: string) => {
    document.execCommand(cmd, false, arg)
    ref.current?.focus()
    emit()
  }

  const emit = () => {
    const html = ref.current?.innerHTML ?? ""
    setEmpty(!ref.current?.textContent?.trim())
    onChange?.(html)
  }

  const ToolBtn = ({ cmd, arg, icon, label }: { cmd: string; arg?: string; icon: React.ReactNode; label: string }) => (
    <button
      type="button"
      title={label}
      aria-label={label}
      // 关掉默认的 mousedown 行为，否则点按钮会先丢焦点
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => exec(cmd, arg)}
      className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      {icon}
    </button>
  )

  return (
    <div className={cn("w-full overflow-hidden rounded-lg border", className)}>
      {/* 工具栏 */}
      <div className="flex flex-wrap items-center gap-0.5 border-b bg-muted/30 px-1 py-0.5">
        <ToolBtn cmd="bold" icon={<BoldIcon className="size-3.5" />} label="加粗" />
        <ToolBtn cmd="italic" icon={<ItalicIcon className="size-3.5" />} label="斜体" />
        <ToolBtn cmd="underline" icon={<UnderlineIcon className="size-3.5" />} label="下划线" />
        <span className="mx-1 h-4 w-px bg-border" />
        <ToolBtn cmd="insertUnorderedList" icon={<ListIcon className="size-3.5" />} label="无序列表" />
        <ToolBtn cmd="insertOrderedList" icon={<ListOrderedIcon className="size-3.5" />} label="有序列表" />
        <ToolBtn cmd="formatBlock" arg="blockquote" icon={<QuoteIcon className="size-3.5" />} label="引用" />
        <ToolBtn cmd="formatBlock" arg="pre" icon={<CodeIcon className="size-3.5" />} label="代码块" />
        <span className="mx-1 h-4 w-px bg-border" />
        <ToolBtn cmd="undo" icon={<UndoIcon className="size-3.5" />} label="撤销" />
        <ToolBtn cmd="redo" icon={<RedoIcon className="size-3.5" />} label="重做" />
      </div>

      {/* 编辑区 */}
      <div className="relative">
        <div
          ref={ref}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          onInput={emit}
          onBlur={emit}
          style={{ minHeight }}
          className="prose-sm max-w-none overflow-y-auto px-3 py-2.5 text-xs leading-6 outline-none [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-2 [&_blockquote]:text-muted-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_h1]:text-lg [&_h1]:font-semibold [&_h2]:text-base [&_h2]:font-medium [&_h3]:text-sm [&_h3]:font-medium [&_li]:ml-4 [&_pre]:rounded [&_pre]:bg-muted [&_pre]:p-2 [&_pre]:font-mono [&_ul]:list-disc [&_ol]:list-decimal"
        />
        {empty && (
          <p className="pointer-events-none absolute left-3 top-2.5 text-xs text-muted-foreground">{placeholder}</p>
        )}
      </div>
    </div>
  )
}

export default RichTextEditor
