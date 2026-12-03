import { useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowUpIcon,
  BellIcon,
  DownloadIcon,
  FileUpIcon,
  PlusIcon,
  UploadIcon,
} from "lucide-react"
import { toast } from "sonner"
import hero from "@/assets/hero.png"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { PreviewCard, SplitCards } from "@/gallery/frame"

type Row = { id: string; name: string; level: string; service: string; users: number }
type PageStyle = "numbers" | "mini" | "simple" | "jumper" | "total" | "edges" | "dots" | "more"
type FileKind = "export" | "download" | "tour"


const seed: Row[] = [
  ["支付超时", "严重", "支付", 128],
  ["验证码变慢", "警告", "登录", 54],
  ["索引延迟", "提示", "搜索", 17],
  ["令牌失效", "警告", "推送", 9],
  ["重试堆积", "严重", "支付", 86],
  ["磁盘吃紧", "警告", "主机", 4],
  ["证书将过期", "提示", "网关", 1],
  ["队列变长", "警告", "任务", 22],
  ["缓存未命中", "提示", "搜索", 40],
  ["短信失败", "严重", "登录", 73],
  ["账单对不上", "警告", "支付", 6],
  ["地区抽风", "提示", "推送", 11],
  ["慢查询", "警告", "数据", 15],
  ["副本落后", "严重", "数据", 2],
  ["登录暴增", "提示", "登录", 240],
  ["图片损坏", "警告", "素材", 8],
  ["权限拒绝", "提示", "账号", 19],
  ["任务重跑", "警告", "任务", 13],
].map(([name, level, service, users], index) => ({
  id: `A-${index + 1}`,
  name: String(name),
  level: String(level),
  service: String(service),
  users: Number(users),
}))

let sharedRows = seed.slice()
let queuedRows: Row[] | null = null
let queuedTour = false
let queuedDownload = false

const bridge: {
  apply: ((next: Row[]) => void) | null
  download: (() => void) | null
  startTour: (() => void) | null
} = { apply: null, download: null, startTour: null }

function saveFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function toCsv(rows: Row[]) {
  const head = "id,name,level,service,users"
  const body = rows.map((row) =>
    [row.id, row.name, row.level, row.service, row.users].join(","),
  )
  return [head, ...body].join("\n")
}

function parseImport(text: string, filename: string): Row[] {
  const trimmed = text.trim()
  if (filename.endsWith(".json") || trimmed.startsWith("[")) {
    const parsed = JSON.parse(trimmed) as unknown
    if (!Array.isArray(parsed)) throw new Error("shape")
    return parsed.map((item, index) => {
      const row = item as Partial<Row>
      return {
        id: row.id || `I-${index + 1}`,
        name: String(row.name ?? ""),
        level: String(row.level ?? "提示"),
        service: String(row.service ?? ""),
        users: Number(row.users ?? 0),
      }
    })
  }
  const [header, ...lines] = trimmed.split(/\r?\n/)
  const keys = header.split(",").map((key) => key.trim())
  return lines.filter(Boolean).map((line, index) => {
    const cells = line.split(",")
    const record: Record<string, string> = {}
    keys.forEach((key, cell) => {
      record[key] = cells[cell]?.trim() ?? ""
    })
    return {
      id: record.id || `I-${index + 1}`,
      name: record.name || "未命名",
      level: record.level || "提示",
      service: record.service || "",
      users: Number(record.users || 0),
    }
  })
}

function commitRows(next: Row[]) {
  sharedRows = next
  if (bridge.apply) bridge.apply(next)
  else queuedRows = next
  toast.success(`导入 ${next.length} 行`)
}

async function readImport(file: File | undefined) {
  if (!file) return
  try {
    const text = await file.text()
    const next = parseImport(text, file.name)
    if (next.length === 0) throw new Error("empty")
    commitRows(next)
  } catch {
    toast.error("只能导入 CSV 或 JSON")
  }
}

function saveRows(data: Row[], filename: string, label: string) {
  if (data.length === 0) {
    toast.error("没有可下载的行")
    return
  }
  const json = filename.endsWith(".json")
  saveFile(
    filename,
    json ? JSON.stringify(data, null, 2) : toCsv(data),
    json ? "application/json" : "text/csv",
  )
  toast.success(`${label} ${data.length} 行`)
}

function requestFileAction(kind: FileKind) {
  if (window.location.hash !== "#files") window.location.hash = "files"
  if (kind === "export") {
    saveRows(sharedRows, "alerts.csv", "已导出")
    return
  }
  if (kind === "download") {
    if (bridge.download) bridge.download()
    else queuedDownload = true
    return
  }
  if (bridge.startTour) bridge.startTour()
  else queuedTour = true
}

function pageWindow(current: number, count: number): Array<number | "gap"> {
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1)
  const items: Array<number | "gap"> = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(count - 1, current + 1)
  if (start > 2) items.push("gap")
  for (let number = start; number <= end; number += 1) items.push(number)
  if (end < count - 1) items.push("gap")
  items.push(count)
  return items
}

const tourCopy = [
  "",
  "导入会用 CSV 或 JSON 换掉这张表。可以先导出，改两行再导回来。",
  "导出可以下载全部，或只下载勾选的行，格式是 CSV 或 JSON。",
  "下载当前页、选中行，或生成一份带进度的报告。",
]

export function FileActionsSection() {
  const [rows, setRows] = useState(() => {
    if (queuedRows) {
      const next = queuedRows
      queuedRows = null
      return next
    }
    return seed
  })
  const [page, setPage] = useState(1)
  const [pageSize] = useState(5)
  const [style] = useState<PageStyle>("numbers")
  const [shown, setShown] = useState(5)
  const [progress, setProgress] = useState<number | null>(null)
  const [picked, setPicked] = useState<string[]>([])
  const [tour, setTour] = useState(() => {
    if (queuedTour) {
      queuedTour = false
      return 1
    }
    return 0
  })
  const [jump, setJump] = useState("")
  const [preview, setPreview] = useState<Row[] | null>(null)
  const [queue, setQueue] = useState<{ name: string; progress: number }[]>([])
  const fileRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<number | null>(null)

  if (!queuedRows) sharedRows = rows

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const visible = useMemo(() => {
    if (style === "more") return rows.slice(0, shown)
    const start = (safePage - 1) * pageSize
    return rows.slice(start, start + pageSize)
  }, [pageSize, rows, safePage, shown, style])

  const go = (next: number) => setPage(Math.min(pageCount, Math.max(1, next)))

  const downloadReport = () => {
    if (timerRef.current) return
    setProgress(8)
    let value = 8
    timerRef.current = window.setInterval(() => {
      value += 18
      if (value >= 100) {
        if (timerRef.current) window.clearInterval(timerRef.current)
        timerRef.current = null
        setProgress(100)
        saveFile("report.txt", `告警报告\n共 ${sharedRows.length} 条\n`, "text/plain")
        toast.success("报告已下载")
        window.setTimeout(() => setProgress(null), 600)
        return
      }
      setProgress(value)
    }, 80)
  }

  useEffect(() => {
    bridge.apply = (next) => {
      setRows(next)
      setPage(1)
      setShown(pageSize)
      setPicked([])
    }
    bridge.download = () => downloadReport()
    bridge.startTour = () => setTour(1)
    return () => {
      bridge.apply = null
      bridge.download = null
      bridge.startTour = null
    }
  })

  useEffect(() => {
    if (!queuedDownload) return
    queuedDownload = false
    downloadReport()
    // 只在挂载时补做速度拨盘排队的下载。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => () => {
    if (timerRef.current) window.clearInterval(timerRef.current)
  }, [])

  const ring = (step: number) =>
    tour === step ? "rounded-md ring-2 ring-primary ring-offset-2 ring-offset-background" : ""

  const stageFile = async (file: File | undefined) => {
    if (!file) return
    setQueue((current) => [...current.filter((item) => item.name !== file.name), { name: file.name, progress: 35 }])
    try {
      const text = await file.text()
      const next = parseImport(text, file.name)
      if (next.length === 0) throw new Error("empty")
      setQueue((current) => current.map((item) => item.name === file.name ? { ...item, progress: 100 } : item))
      setPreview(next)
    } catch {
      toast.error(`${file.name} 不是 CSV 或 JSON，表格没有换`)
      setQueue((current) => current.filter((item) => item.name !== file.name))
    }
  }

  return (
    <>
      <SplitCards
        items={[
          {
            title: "导入导出工具栏",
            source: "Ant Design · Arco · Mantine · MUI",
            align: "start",
            node: (
              <div
                className="rounded-xl border border-dashed p-3"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault()
                  Array.from(event.dataTransfer.files).forEach((file) => { void stageFile(file) })
                }}
              >
                <div className="flex flex-wrap items-center gap-2">
                          <input
                            ref={fileRef}
                            type="file"
                            multiple
                            accept=".csv,.json,text/csv,application/json"
                            className="hidden"
                            onChange={(event) => {
                              Array.from(event.target.files ?? []).forEach((file) => { void stageFile(file) })
                              event.target.value = ""
                            }}
                          />
                          <span className={ring(1)}>
                            <Button variant="outline" onClick={() => fileRef.current?.click()}>
                              <UploadIcon data-icon="inline-start" />
                              导入
                            </Button>
                          </span>
                          <span className={ring(2)}>
                            <DropdownMenu>
                              <DropdownMenuTrigger render={<Button variant="outline" />}>
                                <FileUpIcon data-icon="inline-start" />
                                导出
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem onClick={() => saveRows(rows, "alerts.csv", "已导出")}>
                                  全部 CSV
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => saveRows(rows, "alerts.json", "已导出")}>
                                  全部 JSON
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => saveRows(rows.filter((row) => picked.includes(row.id)), "alerts-picked.csv", "已导出")}
                                >
                                  仅选中 CSV
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => saveRows(rows.filter((row) => picked.includes(row.id)), "alerts-picked.json", "已导出")}
                                >
                                  仅选中 JSON
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </span>
                          <span className={`flex flex-wrap gap-2 ${ring(3)}`}>
                            <Button variant="outline" onClick={() => saveRows(visible, "alerts-page.csv", "已下载当前页")}>
                              <DownloadIcon data-icon="inline-start" />
                              下载当前页
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => saveRows(rows.filter((row) => picked.includes(row.id)), "alerts-picked.csv", "已下载选中")}
                            >
                              下载选中
                            </Button>
                            <Button onClick={downloadReport} disabled={progress !== null && progress < 100}>
                              {progress === null ? "下载报告" : progress >= 100 ? "已下载" : `准备 ${progress}%`}
                            </Button>
                          </span>
                          <Button
                            variant="ghost"
                            onClick={() => {
                              sharedRows = seed
                              setRows(seed)
                              setPage(1)
                              setShown(pageSize)
                              setPicked([])
                              toast("已恢复示例数据")
                            }}
                          >
                            恢复示例
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => {
                              const text = ["id\tname\tlevel\tservice\tusers", ...visible.map((row) => [row.id, row.name, row.level, row.service, row.users].join("\t"))].join("\n")
                              void navigator.clipboard.writeText(text)
                              toast.success("已复制当前页")
                            }}
                          >
                            复制当前页
                          </Button>
                        </div>
                {queue.length > 0 && (
                  <ul className="mt-3 grid gap-1 text-xs text-muted-foreground">
                    {queue.map((item) => <li key={item.name}>{item.name} · {item.progress}%</li>)}
                  </ul>
                )}
                {preview && (
                  <div className="mt-3 rounded-lg border p-3 text-sm">
                    <p>预览前 {Math.min(5, preview.length)} 行，共 {preview.length} 行。确认后才替换。</p>
                    <ul className="mt-2 divide-y">
                      {preview.slice(0, 5).map((row) => (
                        <li key={row.id} className="flex justify-between py-1">
                          <span>{row.name}</span>
                          <span className="text-muted-foreground">{row.level} · {row.service}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" onClick={() => { commitRows(preview); setPreview(null) }}>确认替换</Button>
                      <Button size="sm" variant="outline" onClick={() => setPreview(null)}>取消</Button>
                    </div>
                  </div>
                )}
                {progress !== null && <Progress value={progress} className="mt-3 max-w-xs" />}
              </div>
            ),
          },
          {
            title: "表格引导",
            source: "新手引导",
            align: "start",
            node: (
              <div className="flex flex-col gap-3">
                <Button size="sm" variant="outline" onClick={() => setTour(1)}>开始引导</Button>
                        {tour > 0 && (
                          <div className="mt-3 max-w-md rounded-xl border p-3 text-sm">
                            <p className="text-xs text-muted-foreground">引导 {tour} / 3</p>
                            <p className="mt-1">{tourCopy[tour]}</p>
                            <div className="mt-3 flex gap-2">
                              <Button size="sm" onClick={() => setTour((step) => (step >= 3 ? 0 : step + 1))}>
                                {tour >= 3 ? "完成" : "下一步"}
                              </Button>
                              <Button size="sm" variant="ghost" onClick={() => setTour(0)}>跳过</Button>
                            </div>
                          </div>
                        )}
              </div>
            ),
          },
          {
            title: "数据表格",
            source: "TanStack 风格",
            align: "start",
            node: (
              <div className="flex flex-col gap-3">
                        <p className="mt-3 text-xs text-muted-foreground">
                          选中 {picked.length} 行，当前第 {safePage} / {pageCount} 页，本页 {visible.length} 行。
                        </p>
                        <Table className="mt-3">
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-10" />
                              <TableHead>编号</TableHead>
                              <TableHead>名称</TableHead>
                              <TableHead>级别</TableHead>
                              <TableHead>服务</TableHead>
                              <TableHead>人数</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {visible.map((row) => (
                              <TableRow key={row.id} data-state={picked.includes(row.id) ? "selected" : undefined}>
                                <TableCell>
                                  <input
                                    type="checkbox"
                                    checked={picked.includes(row.id)}
                                    aria-label={`选择 ${row.name}`}
                                    onChange={(event) => {
                                      setPicked((current) =>
                                        event.target.checked
                                          ? [...current, row.id]
                                          : current.filter((id) => id !== row.id),
                                      )
                                    }}
                                  />
                                </TableCell>
                                <TableCell>{row.id}</TableCell>
                                <TableCell>{row.name}</TableCell>
                                <TableCell>{row.level}</TableCell>
                                <TableCell>{row.service}</TableCell>
                                <TableCell className="tabular-nums">{row.users}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
              </div>
            ),
          },
          { title: "分页 · 页码", source: "页码样式", align: "start", node: <Pager page={safePage} count={pageCount} onGo={go} /> },
          { title: "分页 · 迷你", source: "页码样式", align: "start", node: <Pager page={safePage} count={pageCount} mini onGo={go} /> },
          { title: "分页 · 带总数", source: "页码样式", align: "start", node: <Pager page={safePage} count={pageCount} total={rows.length} onGo={go} /> },
          { title: "分页 · 首末页", source: "页码样式", align: "start", node: <Pager page={safePage} count={pageCount} edges onGo={go} /> },
          {
            title: "分页 · 上一页下一页",
            source: "页码样式",
            align: "start",
            node: (
              <div className="flex items-center gap-2 text-sm">
                <Button size="sm" variant="outline" disabled={safePage === 1} onClick={() => go(safePage - 1)}>上一页</Button>
                <span className="tabular-nums text-muted-foreground">第 {safePage} / {pageCount} 页</span>
                <Button size="sm" variant="outline" disabled={safePage === pageCount} onClick={() => go(safePage + 1)}>下一页</Button>
              </div>
            ),
          },
          {
            title: "分页 · 跳页",
            source: "页码样式",
            align: "start",
            node: (
              <form
                className="flex items-center gap-2 text-sm"
                onSubmit={(event) => {
                  event.preventDefault()
                  const next = Number(jump)
                  if (next >= 1 && next <= pageCount) go(next)
                  setJump("")
                }}
              >
                <Button size="sm" type="button" variant="outline" disabled={safePage === 1} onClick={() => go(safePage - 1)}>上一页</Button>
                <Input value={jump} inputMode="numeric" placeholder={String(safePage)} aria-label="跳转到页" className="w-16" onChange={(event) => setJump(event.target.value)} />
                <Button size="sm" type="submit" variant="outline">跳转</Button>
                <Button size="sm" type="button" variant="outline" disabled={safePage === pageCount} onClick={() => go(safePage + 1)}>下一页</Button>
              </form>
            ),
          },
          {
            title: "分页 · 圆点",
            source: "页码样式",
            align: "start",
            node: (
              <div className="flex items-center gap-1.5" role="navigation" aria-label="圆点分页">
                {Array.from({ length: pageCount }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`第 ${index + 1} 页`}
                    aria-current={index + 1 === safePage ? "page" : undefined}
                    className={`size-2.5 rounded-full ${index + 1 === safePage ? "bg-foreground" : "bg-muted-foreground/30"}`}
                    onClick={() => go(index + 1)}
                  />
                ))}
              </div>
            ),
          },
          {
            title: "分页 · 加载更多",
            source: "页码样式",
            align: "start",
            node: (
              <Button size="sm" variant="outline" disabled={shown >= rows.length} onClick={() => setShown((count) => Math.min(rows.length, count + pageSize))}>
                {shown >= rows.length ? "没有更多了" : `再加载 ${pageSize} 条`}
              </Button>
            ),
          },
        ]}
      />
    </>
  )
}

function Pager({
  page,
  count,
  total,
  mini,
  edges,
  onGo,
}: {
  page: number
  count: number
  total?: number
  mini?: boolean
  edges?: boolean
  onGo: (next: number) => void
}) {
  const size = mini ? "xs" : "sm"
  return (
    <div className="flex flex-wrap items-center gap-1" role="navigation" aria-label="页码">
      {total !== undefined && <span className="mr-2 text-sm text-muted-foreground">共 {total} 条</span>}
      {edges && <Button size={size} variant="outline" disabled={page === 1} onClick={() => onGo(1)}>首页</Button>}
      <Button size={size} variant="outline" disabled={page === 1} onClick={() => onGo(page - 1)}>上一页</Button>
      {pageWindow(page, count).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className="px-1 text-muted-foreground">…</span>
        ) : (
          <Button
            key={item}
            size={mini ? "icon-xs" : "icon-sm"}
            variant={item === page ? "default" : "ghost"}
            onClick={() => onGo(item)}
          >
            {item}
          </Button>
        ),
      )}
      <Button size={size} variant="outline" disabled={page === count} onClick={() => onGo(page + 1)}>下一页</Button>
      {edges && <Button size={size} variant="outline" disabled={page === count} onClick={() => onGo(count)}>末页</Button>}
    </div>
  )
}

const catalog = {
  华东: ["上海", "杭州", "南京"],
  华北: ["北京", "天津"],
  华南: ["深圳", "广州"],
}
const pool = ["柱状图", "桑基图", "登录窗", "告警台", "粒子", "字体", "分页", "导入"]
const people = ["林夏", "周宁", "何川", "苏晚"]
const tree: Record<string, string[]> = {
  图表: ["柱状图", "折线图", "桑基图"],
  界面: ["分页", "穿梭框", "水印"],
  反馈: ["结果页", "引导", "徽标"],
}
const swatches = ["#0f172a", "#1d4ed8", "#0f766e", "#b45309", "#be123c", "#6d28d9", "#e7e5e4", "#facc15"]

export function MarketPiecesSection() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <PreviewCard title="穿梭框" source="Ant Design Transfer">
          <TransferBox />
        </PreviewCard>
        <PreviewCard title="级联选择" source="Ant Design Cascader">
          <CascaderBox />
        </PreviewCard>
        <PreviewCard title="描述列表" source="Ant Design Descriptions">
          <DescriptionBox />
        </PreviewCard>
        <PreviewCard title="结果页" source="Ant Design Result">
          <ResultBox />
        </PreviewCard>
        <PreviewCard title="图片预览" source="Ant Design Image">
          <ImageBox />
        </PreviewCard>
        <PreviewCard title="水印" source="Ant Design Watermark">
          <WatermarkBox />
        </PreviewCard>
        <PreviewCard title="锚点" source="Ant Design Anchor">
          <div className="flex flex-wrap gap-3 text-sm">
            <a className="underline" href="#files">导入导出</a>
            <a className="underline" href="#market">这一栏</a>
            <a className="underline" href="#top">回到顶部</a>
          </div>
        </PreviewCard>
        <PreviewCard title="分段选择" source="Ant Design Segmented">
          <SegmentBox />
        </PreviewCard>
        <PreviewCard title="数字输入" source="Ant Design InputNumber">
          <NumberBox />
        </PreviewCard>
        <PreviewCard title="时间选择" source="Ant Design TimePicker">
          <TimeBox />
        </PreviewCard>
        <PreviewCard title="自动完成" source="Ant Design AutoComplete">
          <CompleteBox />
        </PreviewCard>
        <PreviewCard title="提及" source="Ant Design Mentions">
          <MentionBox />
        </PreviewCard>
        <PreviewCard title="树选择" source="Ant Design TreeSelect">
          <TreeBox />
        </PreviewCard>
        <PreviewCard title="颜色" source="Ant Design ColorPicker">
          <ColorBox />
        </PreviewCard>
        <PreviewCard title="气泡确认" source="Ant Design Popconfirm">
          <ConfirmBox />
        </PreviewCard>
        <PreviewCard title="评论" source="Ant Design Comment">
          <CommentBox />
        </PreviewCard>
        <PreviewCard title="操作列表" source="Ant Design List">
          <ActionListBox />
        </PreviewCard>
        <PreviewCard title="分割条" source="Arco ResizeBox" className="lg:col-span-2">
          <SplitPane />
        </PreviewCard>
        <PreviewCard title="侧栏菜单" source="Ant Design Menu">
          <SideMenu />
        </PreviewCard>
        <PreviewCard title="底部导航" source="MUI BottomNavigation">
          <BottomNav />
        </PreviewCard>
        <PreviewCard title="速度拨盘" source="MUI SpeedDial">
          <SpeedDial />
        </PreviewCard>
        <PreviewCard title="引导" source="Ant Design Tour">
          <p className="text-sm text-muted-foreground">三步高亮导入、导出和下载。可以下一步，也可以跳过。</p>
          <Button className="mt-3" variant="outline" onClick={() => requestFileAction("tour")}>开始引导</Button>
        </PreviewCard>
        <PreviewCard title="徽标数" source="Ant Design Badge">
          <BadgeBox />
        </PreviewCard>
        <PreviewCard title="头像组" source="MUI AvatarGroup">
          <AvatarBox />
        </PreviewCard>
      </div>
      <BackTop />
    </>
  )
}

function TransferBox() {
  const [left, setLeft] = useState(pool.slice(0, 5))
  const [right, setRight] = useState(pool.slice(5))
  const [fromLeft, setFromLeft] = useState<string[]>([])
  const [fromRight, setFromRight] = useState<string[]>([])
  const move = (toRight: boolean) => {
    const source = toRight ? fromLeft : fromRight
    if (source.length === 0) {
      toast("先勾选要移动的项")
      return
    }
    if (toRight) {
      setRight((items) => [...items, ...fromLeft])
      setLeft((items) => items.filter((item) => !fromLeft.includes(item)))
      setFromLeft([])
    } else {
      setLeft((items) => [...items, ...fromRight])
      setRight((items) => items.filter((item) => !fromRight.includes(item)))
      setFromRight([])
    }
  }
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
      <PickList title="未选" items={left} picked={fromLeft} onPick={setFromLeft} />
      <div className="grid gap-2">
        <Button size="sm" variant="outline" onClick={() => move(true)}>到右边</Button>
        <Button size="sm" variant="outline" onClick={() => move(false)}>到左边</Button>
      </div>
      <PickList title="已选" items={right} picked={fromRight} onPick={setFromRight} />
    </div>
  )
}

function CascaderBox() {
  const [region, setRegion] = useState<keyof typeof catalog | null>(null)
  const [city, setCity] = useState<string | null>(null)
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(catalog) as Array<keyof typeof catalog>).map((name) => (
          <Button key={name} size="sm" variant={region === name ? "default" : "outline"} onClick={() => { setRegion(name); setCity(null) }}>
            {name}
          </Button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {(region ? catalog[region] : []).map((name) => (
          <Button key={name} size="sm" variant={city === name ? "default" : "outline"} onClick={() => setCity(name)}>
            {name}
          </Button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{region && city ? `${region} / ${city}` : "先选地区，再选城市"}</p>
    </>
  )
}

const details = [
  { id: "A-1842", service: "支付", level: "严重", users: "128 人", owner: "林夏" },
  { id: "A-1901", service: "登录", level: "警告", users: "54 人", owner: "周宁" },
  { id: "A-2044", service: "搜索", level: "提示", users: "17 人", owner: "何川" },
]

function DescriptionBox() {
  const [index, setIndex] = useState(0)
  const item = details[index]
  return (
    <>
      <div className="mb-3 flex gap-2">
        {details.map((detail, detailIndex) => (
          <Button key={detail.id} size="sm" variant={index === detailIndex ? "default" : "outline"} onClick={() => setIndex(detailIndex)}>
            {detail.id}
          </Button>
        ))}
      </div>
      <dl className="grid grid-cols-[5rem_1fr] gap-y-2 text-sm">
        <dt className="text-muted-foreground">编号</dt><dd>{item.id}</dd>
        <dt className="text-muted-foreground">服务</dt><dd>{item.service}</dd>
        <dt className="text-muted-foreground">级别</dt><dd>{item.level}</dd>
        <dt className="text-muted-foreground">影响</dt><dd>{item.users}</dd>
        <dt className="text-muted-foreground">处理人</dt><dd>{item.owner}</dd>
      </dl>
    </>
  )
}

const results = {
  成功: ["导出完成", "CSV 已经下载到本地。"],
  失败: ["导入失败", "文件不是 CSV 或 JSON。"],
  空: ["还没有文件", "先从工具栏导入一份。"],
  "403": ["没有权限", "这个报告只给值班的人下载。"],
  "404": ["找不到文件", "这份报告可能已经被清掉。"],
} as const

function ResultBox() {
  const [result, setResult] = useState<keyof typeof results>("成功")
  const [title, body] = results[result]
  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2">
        {(Object.keys(results) as Array<keyof typeof results>).map((item) => (
          <Button key={item} size="sm" variant={result === item ? "default" : "outline"} onClick={() => setResult(item)}>
            {item}
          </Button>
        ))}
      </div>
      <div className="rounded-xl border px-4 py-8 text-center">
        <p className="text-lg font-medium">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{body}</p>
      </div>
    </>
  )
}

function ImageBox() {
  const [preview, setPreview] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setPreview(true)} className="overflow-hidden rounded-lg border">
        <img src={hero} alt="封面" className="h-28 w-44 object-cover" />
      </button>
      <Dialog open={preview} onOpenChange={setPreview}>
        <DialogContent className="sm:max-w-lg">
          <DialogTitle>封面预览</DialogTitle>
          <img src={hero} alt="封面大图" className="w-full rounded-lg" />
        </DialogContent>
      </Dialog>
    </>
  )
}

function WatermarkBox() {
  return (
    <div className="relative h-28 overflow-hidden rounded-xl border">
      <p className="relative z-10 p-4 text-sm">内部预览 · 不要外传</p>
      <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
        {Array.from({ length: 9 }, (_, index) => (
          <span key={index} className="grid place-items-center -rotate-12 text-xs tracking-[0.3em] text-muted-foreground/40">
            内部
          </span>
        ))}
      </div>
    </div>
  )
}

const ranges = {
  日: "今天 18 条告警，严重 4 条。",
  周: "这周 126 条告警，比上周少 11%。",
  月: "这个月 540 条告警，支付占 38%。",
}

function SegmentBox() {
  const [range, setRange] = useState<keyof typeof ranges>("日")
  return (
    <>
      <div className="inline-flex rounded-lg border p-1">
        {(Object.keys(ranges) as Array<keyof typeof ranges>).map((item) => (
          <Button key={item} size="sm" variant={range === item ? "default" : "ghost"} onClick={() => setRange(item)}>
            {item}
          </Button>
        ))}
      </div>
      <p className="mt-3 text-sm">{ranges[range]}</p>
    </>
  )
}

function NumberBox() {
  const [value, setValue] = useState(8)
  const set = (next: number) => setValue(Math.min(99, Math.max(0, next)))
  return (
    <div className="flex items-center gap-2">
      <Button size="icon-sm" variant="outline" aria-label="减少" onClick={() => set(value - 1)}>−</Button>
      <Input
        className="w-20 text-center"
        inputMode="numeric"
        aria-label="数字"
        value={String(value)}
        onChange={(event) => set(Number(event.target.value.replace(/\D/g, "") || 0))}
      />
      <Button size="icon-sm" variant="outline" aria-label="增加" onClick={() => set(value + 1)}>+</Button>
      <span className="text-sm text-muted-foreground">每页 {value} 条</span>
    </div>
  )
}

function TimeBox() {
  const [hour, setHour] = useState(9)
  const [minute, setMinute] = useState(30)
  const pad = (value: number) => String(value).padStart(2, "0")
  return (
    <div className="flex items-center gap-2 text-sm">
      <Input className="w-16 text-center" inputMode="numeric" aria-label="时" value={pad(hour)} onChange={(event) => setHour(Math.min(23, Math.max(0, Number(event.target.value.replace(/\D/g, "") || 0))))} />
      <span>:</span>
      <Input className="w-16 text-center" inputMode="numeric" aria-label="分" value={pad(minute)} onChange={(event) => setMinute(Math.min(59, Math.max(0, Number(event.target.value.replace(/\D/g, "") || 0))))} />
      <span className="text-muted-foreground">值班开始于 {pad(hour)}:{pad(minute)}</span>
    </div>
  )
}

function CompleteBox() {
  const cities = Object.values(catalog).flat()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const matches = cities.filter((city) => city.includes(query.trim()))
  return (
    <div className="relative max-w-xs">
      <Input
        placeholder="输入城市"
        aria-label="城市"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
      />
      {open && (
        <ul className="absolute z-10 mt-1 max-h-40 w-full overflow-auto rounded-lg border bg-popover p-1 text-sm shadow-md">
          {matches.length === 0 && <li className="px-2 py-1 text-muted-foreground">没有匹配</li>}
          {matches.map((city) => (
            <li key={city}>
              <button
                type="button"
                className="w-full rounded-md px-2 py-1 text-left hover:bg-muted"
                onClick={() => {
                  setQuery(city)
                  setOpen(false)
                }}
              >
                {city}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function MentionBox() {
  const [text, setText] = useState("请 ")
  const at = text.lastIndexOf("@")
  const query = at >= 0 && !text.slice(at + 1).includes(" ") && !text.slice(at + 1).includes("\n")
    ? text.slice(at + 1)
    : null
  const hits = query === null ? [] : people.filter((name) => name.includes(query))
  return (
    <div className="relative">
      <Textarea
        value={text}
        aria-label="备注"
        placeholder="输入 @ 提及同事"
        onChange={(event) => setText(event.target.value)}
      />
      {query !== null && hits.length > 0 && (
        <ul className="absolute bottom-full z-10 mb-1 w-40 rounded-lg border bg-popover p-1 text-sm shadow-md">
          {hits.map((name) => (
            <li key={name}>
              <button
                type="button"
                className="w-full rounded-md px-2 py-1 text-left hover:bg-muted"
                onClick={() => setText(`${text.slice(0, at)}@${name} `)}
              >
                @{name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function TreeBox() {
  const [opened, setOpened] = useState<string[]>(["图表"])
  const [leaf, setLeaf] = useState<string | null>(null)
  return (
    <div>
      <ul className="text-sm">
        {Object.entries(tree).map(([branch, leaves]) => (
          <li key={branch}>
            <button
              type="button"
              className="rounded-md px-2 py-1 hover:bg-muted"
              onClick={() => setOpened((current) => current.includes(branch) ? current.filter((item) => item !== branch) : [...current, branch])}
            >
              {opened.includes(branch) ? "▾" : "▸"} {branch}
            </button>
            {opened.includes(branch) && (
              <ul className="ml-4">
                {leaves.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className={`rounded-md px-2 py-1 hover:bg-muted ${leaf === item ? "bg-muted" : ""}`}
                      onClick={() => setLeaf(item)}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-muted-foreground">{leaf ? `已选 ${leaf}` : "选一个叶子"}</p>
    </div>
  )
}

function ColorBox() {
  const [color, setColor] = useState(swatches[1])
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {swatches.map((item) => (
          <button
            key={item}
            type="button"
            aria-label={item}
            className={`size-7 rounded-full ring-offset-2 ring-offset-background ${color === item ? "ring-2 ring-foreground" : ""}`}
            style={{ background: item }}
            onClick={() => setColor(item)}
          />
        ))}
      </div>
      <p className="mt-3 rounded-lg px-3 py-2 text-sm" style={{ background: color, color: color === "#e7e5e4" || color === "#facc15" ? "#111" : "#fff" }}>
        {color}
      </p>
    </div>
  )
}

function ConfirmBox() {
  const [alive, setAlive] = useState(true)
  const [ask, setAsk] = useState(false)
  if (!alive) {
    return <Button size="sm" variant="outline" onClick={() => setAlive(true)}>撤销删除</Button>
  }
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span>草稿报告 · 今天 09:30</span>
      {ask ? (
        <>
          <span className="text-muted-foreground">确认删除？</span>
          <Button size="sm" variant="destructive" onClick={() => { setAlive(false); setAsk(false) }}>删除</Button>
          <Button size="sm" variant="ghost" onClick={() => setAsk(false)}>取消</Button>
        </>
      ) : (
        <Button size="sm" variant="outline" onClick={() => setAsk(true)}>删除</Button>
      )}
    </div>
  )
}

function CommentBox() {
  const [notes, setNotes] = useState([{ id: 1, name: "林夏", text: "先看分页，再导出一份。" }])
  const [draft, setDraft] = useState("")
  return (
    <div>
      <ul className="grid gap-2 text-sm">
        {notes.map((note) => (
          <li key={note.id} className="rounded-lg border px-3 py-2">
            <p className="text-xs text-muted-foreground">{note.name}</p>
            <p>{note.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex gap-2">
        <Input
          value={draft}
          placeholder="写一条回复"
          aria-label="回复"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.currentTarget.form?.requestSubmit()
          }}
        />
        <Button
          variant="outline"
          onClick={() => {
            const text = draft.trim()
            if (!text) return
            setNotes((current) => [...current, { id: Date.now(), name: "我", text }])
            setDraft("")
          }}
        >
          回复
        </Button>
      </div>
    </div>
  )
}

function ActionListBox() {
  const [tasks, setTasks] = useState([
    { id: "t1", title: "核对支付超时", read: false },
    { id: "t2", title: "导出本页告警", read: true },
    { id: "t3", title: "通知值班", read: false },
  ])
  return (
    <ul className="grid gap-2 text-sm">
      {tasks.map((task) => (
        <li key={task.id} className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2">
          <span className={task.read ? "text-muted-foreground line-through" : ""}>{task.title}</span>
          <span className="flex gap-1">
            <Button size="xs" variant="ghost" onClick={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, read: !item.read } : item))}>
              {task.read ? "标为未读" : "标为已读"}
            </Button>
            <Button size="xs" variant="ghost" onClick={() => setTasks((current) => current.filter((item) => item.id !== task.id))}>
              删除
            </Button>
          </span>
        </li>
      ))}
      {tasks.length === 0 && <li className="text-muted-foreground">列表空了</li>}
    </ul>
  )
}

function SplitPane() {
  const parentRef = useRef<HTMLDivElement>(null)
  const [ratio, setRatio] = useState(46)
  const drag = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault()
    const parent = parentRef.current
    if (!parent) return
    const move = (ev: PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      const next = ((ev.clientX - rect.left) / rect.width) * 100
      setRatio(Math.min(75, Math.max(25, next)))
    }
    const up = () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
  }
  return (
    <div ref={parentRef} className="flex h-36 overflow-hidden rounded-xl border">
      <div style={{ width: `${ratio}%` }} className="overflow-hidden bg-muted/40 p-3 text-sm">左侧 {Math.round(ratio)}%</div>
      <button type="button" aria-label="拖动分割" className="w-1.5 shrink-0 cursor-col-resize bg-border" onPointerDown={drag} />
      <div className="min-w-0 flex-1 p-3 text-sm">右侧 {Math.round(100 - ratio)}%</div>
    </div>
  )
}

const menus = {
  概览: "今天 18 条告警，严重 4 条。",
  值班: "林夏在线，下一班是周宁。",
  设置: "每页默认 8 条，导出使用 CSV。",
}

function SideMenu() {
  const [item, setItem] = useState<keyof typeof menus>("概览")
  return (
    <div className="grid grid-cols-[6rem_1fr] overflow-hidden rounded-xl border">
      <div className="grid content-start gap-1 border-r p-2">
        {(Object.keys(menus) as Array<keyof typeof menus>).map((name) => (
          <Button key={name} size="sm" variant={item === name ? "default" : "ghost"} onClick={() => setItem(name)}>
            {name}
          </Button>
        ))}
      </div>
      <p className="p-4 text-sm">{menus[item]}</p>
    </div>
  )
}

const tabs = {
  首页: "回到告警概览。",
  图表: "词典里有二十张图。",
  消息: "3 条未读，最新是支付超时。",
  我的: "值班人林夏。",
}

function BottomNav() {
  const [item, setItem] = useState<keyof typeof tabs>("首页")
  return (
    <div className="overflow-hidden rounded-xl border">
      <p className="px-4 py-6 text-sm">{tabs[item]}</p>
      <div className="grid grid-cols-4 border-t">
        {(Object.keys(tabs) as Array<keyof typeof tabs>).map((name) => (
          <button
            key={name}
            type="button"
            className={`py-2 text-sm ${item === name ? "text-foreground" : "text-muted-foreground"}`}
            onClick={() => setItem(name)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

function SpeedDial() {
  const [open, setOpen] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  return (
    <div className="flex flex-col items-start gap-2">
      <input
        ref={fileRef}
        type="file"
        accept=".csv,.json,text/csv,application/json"
        className="hidden"
        onChange={(event) => {
          void readImport(event.target.files?.[0])
          event.target.value = ""
        }}
      />
      {open && (
        <div className="grid gap-2">
          <Button size="sm" variant="outline" onClick={() => { fileRef.current?.click(); if (window.location.hash !== "#files") window.location.hash = "files" }}>
            导入
          </Button>
          <Button size="sm" variant="outline" onClick={() => requestFileAction("export")}>导出</Button>
          <Button size="sm" variant="outline" onClick={() => requestFileAction("download")}>下载</Button>
        </div>
      )}
      <Button size="icon" aria-label={open ? "收起操作" : "展开操作"} onClick={() => setOpen((value) => !value)}>
        <PlusIcon className={open ? "rotate-45 transition-transform" : "transition-transform"} />
      </Button>
      <p className="text-xs text-muted-foreground">展开后会去导入栏执行。</p>
    </div>
  )
}

function BadgeBox() {
  const [count, setCount] = useState(3)
  return (
    <div className="flex items-center gap-3">
      <span className="relative inline-flex">
        <BellIcon />
        {count > 0 && (
          <span className="absolute -top-2 -right-2 grid min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] text-white">
            {count}
          </span>
        )}
      </span>
      <Button size="sm" variant="outline" onClick={() => setCount((value) => Math.max(0, value - 1))}>−</Button>
      <Button size="sm" variant="outline" onClick={() => setCount((value) => Math.min(99, value + 1))}>+</Button>
    </div>
  )
}

function AvatarBox() {
  const [who, setWho] = useState<string | null>(null)
  const colors = ["bg-sky-600", "bg-teal-700", "bg-amber-700", "bg-rose-700"]
  return (
    <div>
      <div className="flex">
        {people.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            className={`-ml-2 grid size-9 place-items-center rounded-full border-2 border-background text-xs text-white first:ml-0 ${colors[index]}`}
            onClick={() => setWho(name)}
          >
            {name.slice(0, 1)}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{who ? who : "点一个头像"}</p>
    </div>
  )
}

function BackTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  if (!show) return null
  return (
    <Button
      size="icon"
      className="fixed right-6 bottom-6 z-30"
      aria-label="回到顶部"
      onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}
    >
      <ArrowUpIcon />
    </Button>
  )
}

function PickList({
  title,
  items,
  picked,
  onPick,
}: {
  title: string
  items: string[]
  picked: string[]
  onPick: (next: string[]) => void
}) {
  return (
    <div className="rounded-xl border">
      <p className="border-b px-3 py-2 text-xs text-muted-foreground">{title}</p>
      <ul className="max-h-48 overflow-auto p-1 text-sm">
        {items.length === 0 && <li className="px-2 py-1 text-muted-foreground">这一边是空的</li>}
        {items.map((item) => (
          <li key={item}>
            <label className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-muted">
              <input
                type="checkbox"
                checked={picked.includes(item)}
                onChange={(event) => {
                  onPick(
                    event.target.checked
                      ? [...picked, item]
                      : picked.filter((name) => name !== item),
                  )
                }}
              />
              {item}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
