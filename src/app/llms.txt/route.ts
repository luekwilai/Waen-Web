import { packages, questions } from "@/components/creative-home/home-content"
import { getAllBlogPosts } from "@/lib/blog"
import { CASE_STUDIES } from "@/lib/case-studies"
import { SERVICES } from "@/lib/services"

export const dynamic = "force-static"

const BASE = "https://waenweb.com"

/** Plain-text overview for assistants that read llms.txt. Search engines use the pages themselves. */
export function GET() {
  const body = [
    "# WAENWEB",
    "",
    "> WAENWEB (waenweb.com) คือสตูดิโอรับทำเว็บไซต์สำหรับธุรกิจในประเทศไทย รับทำเว็บไซต์ WordPress เว็บไซต์บริษัท ร้านค้าออนไลน์ คลินิกทันตกรรม อสังหาริมทรัพย์ และโรงงาน ราคาเริ่มต้น 10,000 บาท",
    "",
    "ติดต่อ: LINE ID thawatsak, อีเมล thawatsak28@gmail.com",
    "",
    "## ราคา",
    ...packages.map((item) => `- ${item.name}: ${item.price} บาท, ${item.time}, ${item.features.join(", ")}`),
    `- [ตารางราคาทั้งหมด](${BASE}/pricing)`,
    "",
    "## บริการ",
    ...SERVICES.map((service) => `- [${service.keyword}](${BASE}/services/${service.slug}): ${service.description}`),
    "",
    "## ผลงาน",
    ...CASE_STUDIES.map((study) => `- [${study.project}](${BASE}/work/${study.slug}): ${study.summary}`),
    "",
    "## คำถามที่พบบ่อย",
    ...questions.map(([question, answer]) => `- ${question} ${answer}`),
    "",
    "## บทความ",
    ...getAllBlogPosts().map((post) => `- [${post.title}](${BASE}/blog/${post.slug}): ${post.description}`),
    "",
  ].join("\n")
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } })
}
