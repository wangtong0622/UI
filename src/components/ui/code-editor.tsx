/**
 * @gallery form
 * @label 代码编辑器
 * @source shadcn
 */

/**
 * 带行号 + 高亮的轻量代码编辑器。
 *
 * 没上 Monaco/CodeMirror（都 300KB 起）——这里用
 * textarea 叠在渲染层上：底层是带高亮的 pre，上层是透明文字的 textarea，
 * 光标和选区由 textarea 负责，视觉由 pre 负责。
 * 只要两层的字体、行高、padding 完全一致，就能对齐。
 */

import * as React from "react"
import { cn } from "@/lib/utils"

type Lang = "javascript" | "typescript" | "css" | "html" | "json"

/** 极简高亮：只认关键字、字符串、注释、数字 */
const KEYWORDS: Record<Lang, string[]> = {
  javascript: ["const", "let", "var", "function", "return", "if", "else", "for", "while", "class", "new", "await", "async", "import", "export", "from", "default", "true", "false", "null", "undefined", "typeof", "in", "of"],
  typescript: ["const", "let", "var", "function", "return", "if", "else", "for", "while", "class", "new", "await", "async", "import", "export", "from", "default", "true", "false", "null", "undefined", "typeof", "interface", "type", "enum", "as", "implements", "readonly", "public", "private"],
  css: ["@media", "@keyframes", "@import", "from", "to"],
  html: ["div", "span", "class", "id", "html", "body", "head"],
  json: ["true", "false", "null"],
}

/** 一行内的着色（返回 HTML 字符串，注意转义） */
function highlight(code: string, lang: Lang): string {
  const esc = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  const kw = KEYWORDS[lang] ?? []

  // 先处理注释和字符串（避免里面的词被当关键字）
  let out = esc
  const tokens: Array<[string, string]> = []

  // 注释
  out = out.replace(/(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)/g, (m) => {
    tokens.push([`\x00${tokens.length}\x00`, `<span class="text-muted-foreground/70">${m}</span>`])
    return `\x00${tokens.length - 1}\x00`
  })

  // 字符串
  out = out.replace(/("[^"]*"|'[^']*'|`[^`]*`)/g, (m) => {
    tokens.push([`\x01${tokens.length}\x01`, `<span class="text-emerald-600 dark:text-emerald-400">${m}</span>`])
    return `\x01${tokens.length - 1}\x01`
  })

  // 关键字
  const kwRe = new RegExp(`\\b(${kw.join("|")})\\b`, "g")
  out = out.replace(kwRe, `<span class="text-sky-600 dark:text-sky-400">$1</span>`)

  // 数字
  out = out.replace(/\b(\d+(?:\.\d+)?)\b/g, `<span class="text-amber-600 dark:text-amber-400">$1</span>`)

  // 还原占位
  out = out.replace(/\x00(\d+)\x00/g, (_, i) => tokens[Number(i)][1])
  out = out.replace(/\x01(\d+)\x01/g, (_, i) => tokens[Number(i)][1])

  // 换行还原成 <br>（保证行数和 textarea 一致）
  return out.replace(/\n/g, "<br>")
}

export interface CodeEditorProps {
  value?: string
  onChange?: (v: string) => void
  language?: Lang
  /** 行号列宽度 */
  gutter?: boolean
  height?: number
  className?: string
  readOnly?: boolean
}

export function CodeEditor({
  value = "",
  onChange,
  language = "typescript",
  gutter = true,
  height = 260,
  className,
  readOnly = false,
}: CodeEditorProps) {
  const [code, setCode] = React.useState(value)
  const taRef = React.useRef<HTMLTextAreaElement>(null)
  const preRef = React.useRef<HTMLDivElement>(null)

  const lines = code.split("\n")

  // 滚动同步：textarea 滚了，高亮层和行号也要跟着滚
  const syncScroll = () => {
    const ta = taRef.current
    const pre = preRef.current
    if (!ta || !pre) return
    pre.scrollTop = ta.scrollTop
    pre.scrollLeft = ta.scrollLeft
  }

  // Tab 插入两个空格而不是切走焦点
  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Tab") return
    e.preventDefault()
    const ta = e.currentTarget
    const start = ta.selectionStart
    const next = `${code.slice(0, start)}  ${code.slice(ta.selectionEnd)}`
    setCode(next)
    onChange?.(next)
    requestAnimationFrame(() => {
      ta.selectionStart = ta.selectionEnd = start + 2
    })
  }

  return (
    <div
      className={cn("relative flex overflow-hidden rounded-lg border bg-[#0b1020] font-mono text-xs leading-5", className)}
      style={{ height }}
    >
      {/* 行号 */}
      {gutter && (
        <div className="shrink-0 select-none border-r border-white/10 px-2 py-2 text-right text-white/30">
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
      )}

      {/* 编辑区：pre 显示高亮，textarea 只管输入 */}
      <div className="relative min-w-0 flex-1">
        <div
          ref={preRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-auto whitespace-pre px-3 py-2 text-white/90"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: 内容是本地代码，已转义
          dangerouslySetInnerHTML={{ __html: `${highlight(code, language)}\n` }}
        />
        <textarea
          ref={taRef}
          value={code}
          readOnly={readOnly}
          spellCheck={false}
          onChange={(e) => {
            setCode(e.target.value)
            onChange?.(e.target.value)
          }}
          onScroll={syncScroll}
          onKeyDown={onKeyDown}
          className="absolute inset-0 h-full w-full resize-none overflow-auto whitespace-pre bg-transparent px-3 py-2 text-transparent caret-white outline-none selection:bg-sky-500/30"
        />
      </div>
    </div>
  )
}

export default CodeEditor
