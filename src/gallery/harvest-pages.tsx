import { HarvestStage } from "@/gallery/harvest-stage"

export function NewButtonSection() {
  return <HarvestStage kind="button" kicker="按钮" title="新接的按钮" note="磁吸、闪光、变形、弹弓、熔断。一次只挂一个。" />
}

export function NewFormSection() {
  return <HarvestStage kind="form" kicker="表单" title="新接的表单零件" note="选择器、滑杆、评分、签名、验证码。一次只挂一个。" />
}

export function NewTextSection() {
  return <HarvestStage kind="text" kicker="文字" title="新接的文字" note="打字、乱序、翻字、显现、压感。一次只挂一个。" />
}

export function NewCardSection() {
  return <HarvestStage kind="card" kicker="卡片" title="新接的卡片" note="登机牌、叠卡、翻书、轮播、钱包。一次只挂一个。" />
}

export function NewOverlaySection() {
  return <HarvestStage kind="overlay" kicker="浮层" title="浮在上层的东西" note="气泡、弹窗、提示、通知、菜单。一次只挂一个。" />
}

export function NewNavSection() {
  return <HarvestStage kind="nav" kicker="导航" title="导航和标签页" note="导航条、标签页、侧栏、分支菜单。一次只挂一个。" />
}

export function NewDataSection() {
  return <HarvestStage kind="data" kicker="数据" title="数据类零件" note="贡献图、仪表、代码槽、计时器、断点指示器。一次只挂一个。" />
}

export function NewBgSection() {
  return <HarvestStage kind="bg" kicker="背景" title="背景、粒子和光效" note="网格、极光、噪声、光束、星群。一次只挂一个。" />
}

export function NewFxSection() {
  return <HarvestStage kind="fx" kicker="特效" title="着色器和特殊效果" note="扭曲、液态、礼花、半调、抖动着色。一次只挂一个。" />
}

export function NewCursorSection() {
  return <HarvestStage kind="cursor" kicker="光标" title="跟着指针走的东西" note="光标、眩光、拖拽、可变贴近、追视小脸。一次只挂一个。" />
}

export function NewLoaderSection() {
  return <HarvestStage kind="loader" kicker="加载" title="新接的加载" note="骨架和几种加载动画。一次只挂一个。" />
}

export function NewMediaSection() {
  return <HarvestStage kind="media" kicker="媒体" title="图片、视频和文件" note="色度格、像素切换、拖影、文件夹、碎纸机。一次只挂一个。" />
}

export function NewScrollSection() {
  return <HarvestStage kind="scroll" kicker="滚动" title="滚动才出现的" note="滚动显字、字带、漂浮、序号、展开、圆环。一次只挂一个。" />
}
