/**
 * @gallery form
 * @label 表单验证
 * @source shadcn
 */

/**
 * 带校验的表单壳子。
 *
 * 不做重型表单引擎（react-hook-form 那套），
 * 只提供三个东西：字段级校验、错误态样式、提交时全量校验。
 * 中小表单用这个足够，大表单再上专门的库。
 */

import * as React from "react"
import { AlertCircleIcon, CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type Validator = (v: string) => string | null

export type FormField = {
  name: string
  label: string
  placeholder?: string
  type?: "text" | "email" | "password" | "tel"
  /** 必填 */
  required?: boolean
  /** 自定义校验，返回错误文案 */
  validate?: Validator
  /** 输入框下面的提示 */
  hint?: string
}

export interface FormProps {
  fields: FormField[]
  onSubmit?: (values: Record<string, string>) => void
  className?: string
  submitText?: string
}

/** 常用校验器 */
export const rules = {
  required: (msg = "此项必填"): Validator => (v) => (v.trim() ? null : msg),
  email: (msg = "邮箱格式不对"): Validator => (v) => (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? msg : null),
  minLen: (n: number, msg?: string): Validator => (v) =>
    v && v.length < n ? msg ?? `至少 ${n} 个字符` : null,
  maxLen: (n: number, msg?: string): Validator => (v) =>
    v && v.length > n ? msg ?? `最多 ${n} 个字符` : null,
  phone: (msg = "手机号格式不对"): Validator => (v) =>
    v && !/^1[3-9]\d{9}$/.test(v) ? msg : null,
}

export function Form({ fields, onSubmit, className, submitText = "提交" }: FormProps) {
  const [values, setValues] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, ""]))
  )
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [touched, setTouched] = React.useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = React.useState(false)

  const check = (field: FormField, v: string): string | null => {
    if (field.required && !v.trim()) return "此项必填"
    if (field.validate) return field.validate(v)
    return null
  }

  const validateOne = (field: FormField, v: string) => {
    const err = check(field, v)
    setErrors((prev) => {
      const next = { ...prev }
      if (err) next[field.name] = err
      else delete next[field.name]
      return next
    })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    for (const f of fields) {
      const err = check(f, values[f.name] ?? "")
      if (err) next[f.name] = err
    }
    setErrors(next)
    setSubmitted(true)
    if (Object.keys(next).length === 0) onSubmit?.(values)
  }

  return (
    <form onSubmit={submit} className={cn("w-full max-w-sm space-y-3", className)} noValidate>
      {fields.map((f) => {
        const err = errors[f.name]
        const ok = touched[f.name] && !err && (values[f.name] ?? "").trim()
        return (
          <div key={f.name}>
            <label className="mb-1 flex items-center gap-1 text-[11px] text-muted-foreground">
              {f.label}
              {f.required && <span className="text-destructive">*</span>}
            </label>
            <div className="relative">
              <input
                type={f.type ?? "text"}
                value={values[f.name] ?? ""}
                placeholder={f.placeholder}
                onChange={(e) => {
                  const v = e.target.value
                  setValues((prev) => ({ ...prev, [f.name]: v }))
                  if (touched[f.name]) validateOne(f, v)
                }}
                onBlur={() => {
                  setTouched((prev) => ({ ...prev, [f.name]: true }))
                  validateOne(f, values[f.name] ?? "")
                }}
                className={cn(
                  "h-9 w-full rounded-lg border bg-background px-2.5 pr-8 text-xs transition-colors outline-none",
                  err ? "border-destructive focus:ring-2 focus:ring-destructive/30" : "focus:ring-2 focus:ring-ring/40"
                )}
              />
              {ok && <CheckIcon className="absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-emerald-500" />}
            </div>
            {err ? (
              <p className="mt-1 flex items-center gap-1 text-[10px] text-destructive">
                <AlertCircleIcon className="size-3" />
                {err}
              </p>
            ) : f.hint ? (
              <p className="mt-1 text-[10px] text-muted-foreground">{f.hint}</p>
            ) : null}
          </div>
        )
      })}

      <button
        type="submit"
        className="h-9 w-full rounded-lg bg-primary text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        {submitText}
      </button>

      {submitted && Object.keys(errors).length > 0 && (
        <p className="text-[10px] text-destructive">
          还有 {Object.keys(errors).length} 处需要修改
        </p>
      )}
    </form>
  )
}

export default Form
