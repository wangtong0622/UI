/**
 * @gallery card
 * @label 弹跳卡
 * @source 本地
 */
import BounceCards from "@/components/novel/bounce-cards"

const swatch = (a: string, b: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="640" height="800" fill="url(#g)"/><text x="50%" y="54%" text-anchor="middle" font-size="64" fill="white" font-family="sans-serif">${label}</text></svg>`,
  )}`

const images = [swatch("#111827", "#6366f1", "壹"), swatch("#7c2d12", "#fb7185", "贰"), swatch("#164e63", "#22d3ee", "叁"), swatch("#365314", "#a3e635", "肆")]

export default function Preview() {
  return (
    <div className="grid h-full min-h-[24rem] place-items-center overflow-hidden">
      <BounceCards images={images} />
    </div>
  )
}
