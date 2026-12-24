// Data shared by the server-rendered markup and the browser script of the homepage.
import portfolioProjects from "@/components/creative-home/portfolio-data.json"
import { packages } from "@/components/creative-home/home-content"
import { QUOTE_FEATURES } from "@/components/creative-home/calculator-model"
import { CASE_STUDY_SLUGS } from "@/lib/case-study-slugs"

export const LINE_URL = "https://line.me/ti/p/~thawatsak"
export const EMAIL = "thawatsak28@gmail.com"
export const baht = (n: number) => `฿${n.toLocaleString("en-US")}`

/** Display order, image key and bar height (%) of each project. Text comes from portfolio-data.json. */
const WORK_ORDER: [title: string, key: string, height: number][] = [
  ["Smile Gallery Clinic", "smile", 100],
  ["Origin Condo", "origin", 60],
  ["A-Factory", "afactory", 80],
  ["One River Rama 3", "oneriver", 100],
  ["Siam Family Dental", "siam", 88],
  ["Flying Turtle", "turtle", 58],
  ["SV AND P", "svnp", 76],
  ["LPS Hotel Supply", "lps", 96],
  ["Grasshopper 420 Collective", "grasshopper", 84],
  ["Smile Gallery Kids clinic", "kids", 62],
  ["VinciSmile Thailand", "vinci", 80],
  ["Prim insurance", "prim", 100],
]

export type Work = { key: string; title: string; category: string; description: string; caseStudy: string; url: string; height: number }

export const WORKS: Work[] = WORK_ORDER.flatMap(([title, key, height]) => {
  const project = portfolioProjects.find((item) => item.title === title)
  if (!project) return []
  return [{ key, title, category: project.category, description: project.description, caseStudy: CASE_STUDY_SLUGS[title] ?? "", url: project.websiteUrl, height }]
})
/** The project opened first (SV AND P). */
export const FIRST_WORK = Math.max(0, WORKS.findIndex((work) => work.key === "svnp"))

/** Packages double as presets of the calculator: same pages and features give the same price. */
const PRESET_SETUP: Record<string, { pages: number; featureIds: string[] }> = {
  Startup: { pages: 3, featureIds: [] },
  Business: { pages: 5, featureIds: ["seo"] },
  "E-Commerce": { pages: 5, featureIds: ["seo", "shop"] },
}
export const PRESETS = packages.map((item) => ({ ...item, total: Number(item.price.replaceAll(",", "")), ...PRESET_SETUP[item.name] }))

const FEATURE_ICONS: Record<string, string> = { seo: "search", shop: "shopping-bag", bilingual: "languages", blog: "file-text", booking: "calendar-check", "contact-form": "mail" }
export const CALC_FEATURES = QUOTE_FEATURES.map((feature) => ({ ...feature, icon: FEATURE_ICONS[feature.id] ?? "check" }))

export const STEPS = [
  { en: "Discover", title: "คุยให้เข้าใจ", text: "รับฟังเป้าหมาย วิเคราะห์ธุรกิจ และวางโครงสร้างเว็บไซต์ร่วมกัน", tags: ["เป้าหมาย", "โครงสร้างเว็บไซต์"] },
  { en: "Design", title: "ออกแบบให้เห็นภาพ", text: "วาง UI/UX พร้อม Mockup เพื่อให้คุณเห็นทิศทางก่อนลงมือพัฒนา", tags: ["UI / UX", "Mockup"] },
  { en: "Develop", title: "ลงมือสร้าง", text: "พัฒนาเว็บไซต์ที่รองรับทุกหน้าจอ พร้อมระบบจัดการเนื้อหา", tags: ["Responsive", "ระบบจัดการเนื้อหา"] },
  { en: "Launch", title: "พร้อมเปิดตัว", text: "ทดสอบ นำขึ้นระบบจริง สอนใช้งาน และส่งต่อการดูแล", tags: ["ทดสอบ", "ส่งมอบและดูแล"] },
]

/**
 * Boxes of the process scene. `box` is x, y, w, h in %; `loose` is the scattered start: x, y, w in % and tilt in degrees.
 * `labels` are the words shown in each of the four steps.
 */
const PHOTO = "url(/studio/img/a-content.webp)"
export const SCENE: { box: number[]; loose: number[]; labels: string[]; role: string; style: string }[] = [
  { box: [0, 0, 100, 10], loose: [4, 6, 40, -6], labels: ["ลูกค้าคือใคร?", "เมนู", "&lt;nav&gt;", "ร้านขนมปังตัวอย่าง"], role: "", style: "" },
  { box: [0, 11, 100, 46], loose: [48, 20, 48, 5], labels: ["เป้าหมายของเว็บ", "ภาพหลัก", "&lt;Hero /&gt;", ""], role: "hr", style: `--im:linear-gradient(90deg,#08281bd9,#08281b00 75%),${PHOTO};--bp:30% 60%` },
  { box: [8, 19, 64, 16], loose: [2, 34, 44, 4], labels: ["อยากให้รู้สึกอย่างไร", "หัวข้อ", "&lt;h1&gt;", "อบสดทุกเช้า"], role: "t", style: "" },
  { box: [8, 40, 26, 10], loose: [54, 48, 36, -5], labels: ["กดแล้วไปไหน?", "ปุ่ม", "&lt;button&gt;", "สั่งเลย"], role: "bt", style: "" },
  { box: [0, 60, 32, 40], loose: [10, 62, 38, -3], labels: ["มีกี่หน้า", "บริการ", "&lt;Card&gt;", ""], role: "", style: `--im:${PHOTO};--bs:480%;--bp:28% 76%` },
  { box: [34, 60, 32, 40], loose: [50, 76, 42, 6], labels: ["ชอบเว็บแบบไหน", "สินค้า", "&lt;Card&gt;", ""], role: "", style: `--im:${PHOTO};--bs:480%;--bp:56% 82%` },
  { box: [68, 60, 32, 40], loose: [4, 83, 34, -4], labels: ["พร้อมเมื่อไร", "ติดต่อ", "&lt;Card&gt;", ""], role: "", style: `--im:${PHOTO};--bs:480%;--bp:26% 22%` },
]

/** Site navigation, used by the desktop dock, the phone menu and the "you are here" label. */
export const SECTIONS = [
  { id: "portfolio", icon: "layout-grid", name: "ผลงาน", note: "เว็บที่ทำจริง 12 เว็บ", page: "/work" },
  { id: "services", icon: "sparkles", name: "บริการ", note: "สิ่งที่เราทำให้คุณ ลองเล่นได้", page: "/#services" },
  { id: "process", icon: "route", name: "ขั้นตอนการทำงาน", note: "4 ขั้น จากไอเดียถึงวันเปิดตัว", page: "/#process" },
  { id: "pricing", icon: "tag", name: "แพ็กเกจ", note: "ดูราคา หรือคำนวณเอง", page: "/#pricing" },
  { id: "articles", icon: "book-open", name: "บทความ", note: "ความรู้สำหรับคนทำธุรกิจ", page: "/blog" },
  { id: "faq", icon: "circle-help", name: "คำถามที่พบบ่อย", note: "ราคา เวลา และการดูแล", page: "/#faq" },
  { id: "contact", icon: "message-circle", name: "ติดต่อเรา", note: "ปรึกษาและประเมินราคาฟรี", page: "/#contact" },
]
