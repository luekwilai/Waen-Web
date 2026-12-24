import "./studio.css"
import { HomeBoot } from "./home-boot"
import { homeMarkup } from "./home-markup"
import { footerMarkup, shellMarkup } from "./shell-markup"

const ROOT_ID = "studio-home"

export function StudioHome() {
  const html = `<a class="vh" href="#main">ข้ามไปเนื้อหา</a>${homeMarkup()}${footerMarkup({ home: true })}${shellMarkup({ home: true })}`
  return (
    <>
      <div id={ROOT_ID} className="w27" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
      <HomeBoot rootId={ROOT_ID} />
    </>
  )
}
