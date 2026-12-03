import { Fragment, useMemo, useState } from "react"
import { flexRender } from "@tanstack/react-table"
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from "@tanstack/react-table/legacy"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SplitCards } from "@/gallery/frame"

type AlertRow = {
  id: string
  name: string
  level: string
  service: string
  users: number
  note: string
}

const data: AlertRow[] = [
  ["支付超时", "严重", "支付", 128, "渠道超时，重试已经堆上"],
  ["验证码变慢", "警告", "登录", 54, "短信供应商切换中"],
  ["索引延迟", "提示", "搜索", 17, "延迟大约 40 秒"],
  ["令牌失效", "警告", "推送", 9, "一批设备要重新登记"],
  ["重试堆积", "严重", "支付", 86, "和支付超时是同一批"],
  ["磁盘吃紧", "警告", "主机", 4, "剩下不到两成"],
  ["证书将过期", "提示", "网关", 1, "还有 9 天"],
  ["队列变长", "警告", "任务", 22, "消费速度掉了一半"],
  ["缓存未命中", "提示", "搜索", 40, "热点键过期"],
  ["短信失败", "严重", "登录", 73, "供应商返回 500"],
  ["账单对不上", "警告", "支付", 6, "差 3 笔"],
  ["慢查询", "警告", "数据", 15, "有一条超过 2 秒"],
].map(([name, level, service, users, note], index) => ({
  id: `A-${index + 1}`,
  name: String(name),
  level: String(level),
  service: String(service),
  users: Number(users),
  note: String(note),
}))

export function DataTableSection() {
  const [sorting, setSorting] = useState<Array<{ id: string; desc: boolean }>>([])
  const [global, setGlobal] = useState("")
  const [expanded, setExpanded] = useState<string | null>(null)
  const [density, setDensity] = useState<"紧" | "标准">("标准")
  const [visibility, setVisibility] = useState<Record<string, boolean>>({})
  const columns = useMemo<LegacyColumnDef<AlertRow>[]>(() => [
    { accessorKey: "id", header: "编号" },
    { accessorKey: "name", header: "名称" },
    { accessorKey: "level", header: "级别" },
    { accessorKey: "service", header: "服务" },
    { accessorKey: "users", header: "人数" },
  ], [])
  const table = useLegacyTable({
    data,
    columns,
    state: { sorting, globalFilter: global, columnVisibility: visibility },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobal,
    onColumnVisibilityChange: setVisibility,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  })

  return (
    <>
      <SplitCards
        items={[
          {
            title: "表格搜索与列开关",
            source: "TanStack Table",
            align: "start",
            node: (
              <div className="mb-3 flex flex-wrap items-center gap-2">
                        <Input value={global} placeholder="搜索" aria-label="搜索表格" className="max-w-xs" onChange={(event) => setGlobal(event.target.value)} />
                        {table.getAllLeafColumns().map((column) => (
                          <Button key={column.id} size="sm" variant={column.getIsVisible() ? "default" : "outline"} onClick={() => column.toggleVisibility()}>
                            {String(column.columnDef.header)}
                          </Button>
                        ))}
                        <Button size="sm" variant="outline" onClick={() => setDensity((value) => value === "紧" ? "标准" : "紧")}>{density}</Button>
                      </div>
            ),
          },
          {
            title: "告警表 · 可排序分页",
            source: "TanStack Table",
            align: "start",
            node: (
                      <Table>
                        <TableHeader>
                          {table.getHeaderGroups().map((group) => (
                            <TableRow key={group.id}>
                              {group.headers.map((header) => (
                                <TableHead key={header.id}>
                                  <button type="button" className="text-left" onClick={header.column.getToggleSortingHandler()}>
                                    {flexRender(header.column.columnDef.header, header.getContext())}
                                    {{ asc: " ↑", desc: " ↓" }[header.column.getIsSorted() as string] ?? ""}
                                  </button>
                                </TableHead>
                              ))}
                            </TableRow>
                          ))}
                        </TableHeader>
                        <TableBody>
                          {table.getRowModel().rows.map((row) => (
                            <Fragment key={row.id}>
                              <TableRow className="cursor-pointer" onClick={() => setExpanded((current) => current === row.id ? null : row.id)}>
                                {row.getVisibleCells().map((cell) => (
                                  <TableCell key={cell.id} className={density === "紧" ? "py-1" : ""}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                  </TableCell>
                                ))}
                              </TableRow>
                              {expanded === row.id && (
                                <TableRow key={`${row.id}-detail`}>
                                  <TableCell colSpan={row.getVisibleCells().length} className="text-sm text-muted-foreground">
                                    {row.original.note}
                                  </TableCell>
                                </TableRow>
                              )}
                            </Fragment>
                          ))}
                          {table.getRowModel().rows.length === 0 && (
                            <TableRow>
                              <TableCell colSpan={columns.length}>没有匹配的行</TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
            ),
          },
          {
            title: "表格翻页",
            source: "TanStack Table",
            align: "start",
            node: (
              <div className="mt-3 flex items-center gap-2 text-sm">
                        <Button size="sm" variant="outline" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>上一页</Button>
                        <span className="tabular-nums text-muted-foreground">{table.getState().pagination.pageIndex + 1} / {table.getPageCount()}</span>
                        <Button size="sm" variant="outline" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>下一页</Button>
                      </div>
            ),
          },
        ]}
      />
    </>
  )
}
