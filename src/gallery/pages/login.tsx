import { GalleryPage } from "@/gallery/frame"
import { LoginLabSection } from "@/gallery/expansion"
import { LoginSection } from "@/gallery/login"
import { LoginStageSection } from "@/gallery/login-stage"
import { LoginCardDesigns } from "@/gallery/studios"

export function LoginPage() {
  return (
    <GalleryPage
      id="login"
      kicker="登录"
      title="登录"
      note="十张不同的登录卡片、密码和验证码几种登录方式，还有一整页带背景的登录界面。"
    >
      {LoginSection()}
      {LoginLabSection()}
      {LoginStageSection()}
      {LoginCardDesigns({})}
    </GalleryPage>
  )
}
