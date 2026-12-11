/**
 * @gallery form
 * @label 时间选择
 * @source shadcn
 */

/**
 * 时间选择器（12/24 小时制、秒可选、快捷选项）。
 * 和日期选择器是两回事——它只管时分。
 */

import * as React from "react"
import { ClockIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type HourCycle = 12 | 24

export interface TimePickerProps {
  value?: string
  onChange?: (v: string) => void
  /** 12 或 24 小时制 */
  cycle?: HourCycle
  /** 是否显示秒 */
  showSeconds?: boolean
  /** 分钟步长 */
  step?: 1 | 5 | 15
  className?: string
}

function pad(n: number) {
  return String(n).padStart(2, "0")
}

export function TimePicker({
  value = "09:30",
  onChange,
  cycle = 24,
  showSeconds = false,
  step = 5,
  className,
}: TimePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [h, setH] = React.useState(() => Number(value.split(":")[0] ?? 9))
  const [m, setM] = React.useState(() => Number(value.split(":")[1] ?? 30))
  const [s, setS] = React.useState(() => Number(value.split(":")[2] ?? 0))
  const rootRef = React.useRef<HTMLDivElement>(null)

  const emit = (nh = h, nm = m, ns = s) => {
    const str = showSeconds ? `${pad(nh)}:${pad(nm)}:${pad(ns)}` : `${pad(nh)}:${pad(nm)}`
    onChange?.(str)
  }

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("mousedown", onDown)
    return () => window.removeEventListener("mousedown", onDown)
  }, [open])

  const display = showSeconds
    ? `${pad(h)}:${pad(m)}:${pad(s)}`
    : `${pad(h)}:${pad(m)}`

  // 12 小时制下要显示 AM/PM
  const h12 = h % 12 === 0 ? 12 : h % 12
  const suffix = h < 12 ? "AM" : "PM"

  /** 上下加减的滚轮列 */
  const Col = ({ label, val, min, max, onChange: cb }: { label: string; val: number; min: number; max: number; onChange: (n: number) => void }) => (
    <div className="flex min-w-0 flex-1 flex-col items-center">
      <p className="mb-1 text-[10px] text-muted-foreground">{label}</p>
      <button
        type="button"
        onClick={() => cb(val - 1 < min ? max : val - 1)}
        className="w-full rounded-md py-0.5 text-xs text-muted-foreground hover:bg-accent"
      >
        ▲
      </button>
      <p className="my-1 w-full rounded-md bg-muted/40 py-1.5 text-center font-mono text-sm tabular-nums">
        {pad(val)}
      </p>
      <button
        type="button"
        onClick={() => cb(val + 1 > max ? min : val + 1)}
        className="w-full rounded-md py-0.5 text-xs text-muted-foreground hover:bg-accent"
      >
        ▼
      </button>
    </div>
  )

  return (
    <div ref={rootRef} className={cn("relative inline-block", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm transition-colors hover:bg-accent/50"
      >
        <ClockIcon className="size-4 text-muted-foreground" />
        <span className="font-mono tabular-nums">{display}</span>
        {cycle === 12 && <span className="text-[10px] text-muted-foreground">{suffix}</span>}
      </button>

      {open && (
        <div
          className="absolute left-0 top-full z-50 mt-1.5 w-56 rounded-xl border bg-popover p-2 shadow-lg"
          style={{ animation: "ctx-in 120ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          <div className="flex gap-1.5">
            <Col label={cycle === 12 ? "时" : "时"} val={cycle === 12 ? h12 : h} min={cycle === 12 ? 1 : 0} max={cycle === 12 ? 12 : 23} onChange={(n) => {
              const nh = cycle === 12 ? (suffix === "AM" ? n % 12 : (n % 12) + 12) : n
              setH(nh); emit(nh, m, s)
            }} />
            <Col label="分" val={m} min={0} max={59} onChange={(n) => { setM(n); emit(h, n, s) }} />
            {showSeconds && <Col label="秒" val={s} min={0} max={59} onChange={(n) => { setS(n); emit(h, m, n) }} />}
          </div>

          {/* 快捷选项 */}
          <div className="mt-2 flex flex-wrap gap-1 border-t pt-2">
            {["09:00", "12:00", "18:00", "23:59"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  const [nh, nm] = t.split(":").map(Number)
                  setH(nh); setM(nm); setS(0); emit(nh, nm, 0)
                }}
                className="rounded-md bg-muted/50 px-1.5 py-1 font-mono text-[10px] text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
            <span>步长 {step} 分钟</span>
            <button type="button" onClick={() => setOpen(false)} className="text-foreground hover:underline">
              确定
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TimePicker
