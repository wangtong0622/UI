import { GalleryPage } from "@/gallery/frame"
import { FormLabSection } from "@/gallery/expansion"
import { FormsSection } from "@/gallery/forms"
import { FormDesigns } from "@/gallery/studios"
import { NewFormCards } from "@/gallery/harvest-pages"

export function FormPage() {
  return (
    <GalleryPage
      id="form"
      kicker="控件"
      title="表单"
      note="输入与选择：输入框、下拉、选择器、滑块、评分、签名、验证码。筛选表单那一栏是会改数据的表单，能跟表格联动。"
    >
      {FormsSection()}
      {FormLabSection()}
      {FormDesigns({})}
      {NewFormCards()}
    </GalleryPage>
  )
}
