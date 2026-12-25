// Navigation and footer HTML, shared by the homepage and every inner page.
import { SERVICES } from "@/lib/services"
import { EMAIL, LINE_URL, SECTIONS } from "./home-data"
import { brand, icon, sprite } from "./icons"

export const logoMark = `<svg viewBox="0 0 94 64" aria-hidden="true" fill="currentColor"><rect width="20" height="64" rx="10"/><rect x="24.6" y="27" width="20" height="37" rx="10"/><rect x="49.2" y="12" width="20" height="52" rx="10"/><rect x="74" width="20" height="64" rx="10"/></svg>`

const progressBars = [22, 12, 17, 22].map((height) => `<i style="--h:${height}px"></i>`).join("")

type ShellOptions = { /** true on "/", where links scroll instead of navigating. */ home?: boolean; /** Name shown in the phone bar. */ here?: string; /** Section to highlight. */ active?: string }

export function shellMarkup({ home = false, here = "waenweb", active = "" }: ShellOptions = {}) {
  const href = (section: (typeof SECTIONS)[number]) => (home ? `#${section.id}` : section.page)
  const top = home ? "#hero" : "/"
  const topLabel = home ? "กลับด้านบน" : "waenweb หน้าแรก"
  const on = (id: string) => (id === active ? ' class="on" aria-current="page"' : "")
  return `${sprite}
${home ? "" : `<div class="ihd"><a class="logo" href="/" aria-label="waenweb หน้าแรก">${logoMark}waenweb<sup>®</sup></a><p>Available for your next project</p></div>`}
<nav id="dock" aria-label="เมนูหลัก"><a href="${top}" id="prog" aria-label="${topLabel}">${progressBars}</a>${SECTIONS.filter((section) => section.id !== "contact").map((section) => `<a href="${href(section)}"${on(section.id)}>${section.name}</a>`).join("")}<a class="cta" href="${home ? "#contact" : "/#contact"}">เริ่มโปรเจกต์กัน</a></nav>
<div id="tb"><a href="${top}" aria-label="${topLabel}"><span class="pg" aria-hidden="true">${progressBars}</span><span id="sec"><span>${here}</span></span></a><button id="mb" aria-haspopup="dialog">เมนู ${icon("menu")}</button></div>
<div id="act"><a class="b" href="${LINE_URL}" target="_blank" rel="noreferrer" tabindex="-1">${brand("line")} LINE</a><a class="b" href="${home ? "#contact" : "/#contact"}" tabindex="-1">เริ่มโปรเจกต์กัน ${icon("arrow-up-right")}</a></div>
<dialog id="menu" aria-label="เมนู">${[0, 1, 2, 3].map((n) => `<i style="--n:${n};left:${n * 25}%"></i>`).join("")}
<div class="mi"><div class="mt"><span class="logo">waenweb</span><button class="b" id="mx">ปิด ${icon("x")}</button></div><ul id="ml">${SECTIONS.map((section, i) => `<li style="--n:${i + 1}"><a href="${href(section)}"${on(section.id)}>${icon(section.icon)}<span><b>${section.name}</b><small>${section.note}</small></span>${icon("chevron-right")}</a></li>`).join("")}</ul><div class="mf" style="--n:8"><a class="b" href="${LINE_URL}" target="_blank" rel="noreferrer">${brand("line")} คุยทาง LINE</a><a class="b o" href="/blog">ดูบล็อก ${icon("arrow-up-right")}</a></div></div></dialog>`
}

export function footerMarkup({ home = false }: ShellOptions = {}) {
  const to = (id: string) => (home ? `#${id}` : `/#${id}`)
  return `<footer><div class="fg">
  <div><p>ออกแบบและพัฒนาเว็บไซต์ที่ตั้งใจทำเพื่อธุรกิจของคุณ</p><a href="${LINE_URL}" target="_blank" rel="noreferrer">LINE: thawatsak</a><a href="mailto:${EMAIL}">${EMAIL}</a></div>
  <nav aria-label="สำรวจ"><b>Explore</b><a href="${to("services")}">บริการ</a><a href="${to("process")}">ขั้นตอนการทำงาน</a><a href="/work">ผลงาน</a><a href="${to("pricing")}">แพ็กเกจ</a></nav>
  <nav aria-label="อ่าน"><b>Read &amp; know</b><a href="${to("articles")}">บทความ</a><a href="${to("faq")}">คำถามที่พบบ่อย</a><a href="/blog">อ่านบทความทั้งหมด</a><a href="${to("contact")}">ติดต่อเรา</a></nav>
  <nav aria-label="บริการ"><b>Services</b><a href="/pricing">ราคาทำเว็บไซต์</a>${SERVICES.map((service) => `<a href="/services/${service.slug}">${service.keyword}</a>`).join("")}</nav>
  <nav aria-label="กฎหมาย"><b>Legal</b><a href="/privacy-policy">นโยบายความเป็นส่วนตัว</a><a href="/terms-of-use">เงื่อนไขการใช้งาน</a></nav>
</div>
<div id="wm" aria-hidden="true">${[..."waenweb"].map((letter) => `<span>${letter}</span>`).join("")}</div>
<div class="fe"><span>© ${new Date().getFullYear()} WAENWEB. Made with intention.</span><span>Design. Develop. Deliver. Crafted with care. Built for you.</span>${home ? '<a href="#hero">กลับด้านบน</a>' : '<a href="/">กลับหน้าแรก</a>'}</div></footer>`
}
