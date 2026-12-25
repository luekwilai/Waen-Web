import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { StudioFooter, StudioNav } from "@/components/studio/studio-frame"
import { QUOTE_FEATURES, calculateQuote } from "@/components/creative-home/calculator-model"
import { packages } from "@/components/creative-home/home-content"
import styles from "@/components/marketing/landing.module.css"

const SITE_URL = "https://waenweb.com"
const URL = `${SITE_URL}/pricing`
const LINE_URL = "https://line.me/ti/p/~thawatsak"
const UPDATED = "2026-12-25"
const TITLE = "ทำเว็บไซต์ ราคาเท่าไหร่? ตารางราคารับทำเว็บไซต์ 2026–2027 | WAENWEB"
const DESCRIPTION =
  "ราคาทำเว็บไซต์เริ่มต้น 10,000 บาท แพ็กเกจ 16,000–35,900 บาท ดูตารางราคาตามจำนวนหน้า ราคาฟีเจอร์เสริม ค่าโดเมนและ Hosting ตัวอย่างการคำนวณ และวิธีเทียบใบเสนอราคา"

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", locale: "th_TH", siteName: "WAENWEB", title: TITLE, description: DESCRIPTION, url: URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
}

const baht = (amount: number) => amount.toLocaleString("en-US")
const total = (pages: number, features: string[] = []) => calculateQuote(pages, features).total

const PACKAGE_ROWS: [string, string, string, string][] = [
  ["จำนวนหน้า", "ไม่เกิน 3 หน้า", "ไม่เกิน 5 หน้า", "ไม่เกิน 5 หน้าหลัก"],
  ["ระยะเวลา", "15 วัน", "30 วัน", "45 วัน"],
  ["รองรับมือถือ", "มี", "มี", "มี"],
  ["โครงสร้าง SEO", `เพิ่มได้ +${baht(5900)}`, "พื้นฐาน", "มี"],
  ["ระบบตะกร้าสินค้า", "ไม่มี", "ไม่มี", "10 SKU"],
  ["แก้ไขงาน", "1 จุดใหญ่", "3 จุดใหญ่", "5 จุดใหญ่"],
  ["ดูแลหลังส่งมอบ", "ฟรี 3 เดือน", "ฟรี 3 เดือน", "ประเมินแยก"],
  ["เหมาะกับ", "ธุรกิจเพิ่งเริ่ม อยากมีเว็บไว้แนะนำตัว", "บริษัท คลินิก โรงงาน ที่อยากให้ลูกค้าค้นเจอ", "ร้านที่อยากรับออเดอร์บนเว็บของตัวเอง"],
]

const PAGE_COUNTS = [1, 2, 3, 5, 8, 10, 15, 20]

const EXAMPLES: { name: string; pages: number; features: string[] }[] = [
  { name: "หน้าเดียวแนะนำธุรกิจ พร้อมฟอร์มติดต่อ", pages: 1, features: ["contact-form"] },
  { name: "คลินิก 5 หน้า มีระบบจองคิวและ SEO", pages: 5, features: ["booking", "seo"] },
  { name: "บริษัท 8 หน้า ไทยและอังกฤษ มี SEO", pages: 8, features: ["bilingual", "seo"] },
  { name: "ร้านค้าออนไลน์ 5 หน้า มี SEO", pages: 5, features: ["shop", "seo"] },
]

const RANGES: [string, string, string][] = [
  ["3,000–8,000", "งานพื้นฐาน ใช้ธีมสำเร็จรูป ใส่ข้อความและรูปที่คุณเตรียมมา", "มักไม่รวมโดเมน Hosting และการดูแลหลังส่งงาน"],
  ["8,000–25,000", "เว็บธุรกิจขนาดเล็กถึงกลาง ปรับดีไซน์ให้เข้ากับแบรนด์ รองรับมือถือ แก้เนื้อหาเองได้", "ตรวจว่ารวม SEO พื้นฐานและดูแลกี่เดือน"],
  ["15,000–50,000", "ร้านค้าออนไลน์ มีตะกร้า ชำระเงิน และจัดการสินค้า", "ถามจำนวน SKU และค่าเชื่อมต่อระบบชำระเงิน"],
  ["50,000 ขึ้นไป", "เว็บองค์กรหรือระบบเฉพาะ เชื่อมต่อหลายระบบ หลายภาษา", "ควรมีเอกสารขอบเขตงานและแผนส่งมอบเป็นงวด"],
]

const FAQS: [string, string][] = [
  ["ทำเว็บไซต์ราคาเริ่มต้นเท่าไหร่?", "ที่ WAENWEB งานสั่งทำเริ่มต้น 10,000 บาท รวม 1 หน้าและรองรับทุกหน้าจอ ส่วนแพ็กเกจสำเร็จรูปเริ่มที่ 16,000 บาท ไม่เกิน 3 หน้า ใช้เวลา 15 วัน"],
  ["ทำเว็บไซต์ร้านค้าออนไลน์ราคาเท่าไหร่?", "แพ็กเกจ E-Commerce ราคา 35,900 บาท ไม่เกิน 5 หน้าหลัก มีระบบตะกร้าสินค้า 10 SKU และโครงสร้าง SEO ใช้เวลา 45 วัน สินค้ามากกว่านี้ประเมินราคาเพิ่มก่อนเริ่มงาน"],
  ["ราคารวมโดเมนและ Hosting ไหม?", "ไม่รวม โดเมนและ Hosting เป็นค่าใช้จ่ายรายปีแยกต่างหาก คุณจัดการเองหรือให้เราช่วยดูแลได้ โดยแจ้งค่าใช้จ่ายให้ทราบก่อนตัดสินใจ"],
  ["ชำระเงินอย่างไร?", "แบ่งชำระ 2 งวด งวดแรก 50% ก่อนเริ่มงาน และอีก 50% เมื่องานเสร็จก่อนส่งมอบ ผ่านการโอนเงินหรือ QR PromptPay"],
  ["ทำไมราคาทำเว็บไซต์แต่ละเจ้าต่างกันมาก?", "เพราะขอบเขตงานไม่เท่ากัน สิ่งที่ทำให้ราคาต่างกันคือจำนวนหน้า ฟีเจอร์ ดีไซน์เฉพาะแบรนด์หรือธีมสำเร็จรูป ประสบการณ์ของคนทำ และการดูแลหลังส่งมอบ"],
  ["เว็บสำเร็จรูปถูกกว่าจ้างทำไหม?", "ปีแรกมักถูกกว่า แต่เว็บสำเร็จรูปเก็บค่าบริการรายเดือนไปตลอดและย้ายออกได้ยาก ส่วนการจ้างทำ WordPress จ่ายค่าทำครั้งเดียว หลังจากนั้นมีค่าโดเมนและ Hosting รายปี ควรเทียบค่าใช้จ่ายรวมอย่างน้อย 3 ปี"],
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#page`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "th-TH",
      dateModified: UPDATED,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntity: { "@id": `${URL}#service` },
    },
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "รับทำเว็บไซต์",
      serviceType: "รับทำเว็บไซต์",
      areaServed: { "@type": "Country", name: "Thailand" },
      provider: { "@type": "ProfessionalService", "@id": `${SITE_URL}/#organization`, name: "WAENWEB", url: `${SITE_URL}/` },
      offers: packages.map((item) => ({
        "@type": "Offer",
        name: `แพ็กเกจ ${item.name}`,
        description: item.features.join(", "),
        price: item.price.replaceAll(",", ""),
        priceCurrency: "THB",
        url: URL,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "ราคาทำเว็บไซต์", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
}

export default function PricingPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <StudioNav here="ราคา" active="pricing" />
      <main className={styles.main}>
        <nav className={styles.breadcrumb} aria-label="เส้นทางนำทาง">
          <Link href="/#pricing"><ArrowLeft size={15} aria-hidden="true" /> กลับหน้าแรก</Link>
          <span>ราคาทำเว็บไซต์</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>อัปเดต {new Date(UPDATED).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" })}</p>
          <h1>ทำเว็บไซต์ ราคาเท่าไหร่?</h1>
          <p className={styles.lead}>
            ทำเว็บไซต์กับ WAENWEB เริ่มต้น 10,000 บาทสำหรับ 1 หน้า แพ็กเกจสำเร็จรูปราคา 16,000 ถึง 35,900 บาท ใช้เวลา 15 ถึง 45 วัน
            ราคาไม่รวมโดเมนและ Hosting หน้านี้รวมทุกตัวเลขที่ใช้ประเมินราคาจริง ให้คุณวางงบได้ก่อนทักมาคุย
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/#calc">คำนวณราคาเว็บของคุณ <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a className={styles.secondary} href={LINE_URL} target="_blank" rel="noreferrer">ถามราคาทาง LINE <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="packages-title">
          <h2 id="packages-title">ราคาแพ็กเกจทำเว็บไซต์</h2>
          <div className={styles.table} role="region" aria-labelledby="packages-title" tabIndex={0}>
            <table>
              <thead><tr><td />{packages.map((item) => <th scope="col" key={item.name}>{item.name}</th>)}</tr></thead>
              <tbody>
                <tr><th scope="row">ราคา</th>{packages.map((item) => <td key={item.name}><strong>{item.price} บาท</strong></td>)}</tr>
                {PACKAGE_ROWS.map(([label, ...cells]) => (
                  <tr key={label}><th scope="row">{label}</th>{cells.map((cell, i) => <td key={packages[i].name}>{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="pages-title">
          <h2 id="pages-title">ราคาตามจำนวนหน้า</h2>
          <div className={styles.prose}><p>ถ้าแพ็กเกจยังไม่พอดี เลือกจำนวนหน้าเองได้ หน้าแรก 10,000 บาท หน้าที่ 2 และ 3 เพิ่มหน้าละ 3,000 บาท ตั้งแต่หน้าที่ 4 เพิ่มหน้าละ 2,000 บาท</p></div>
          <div className={styles.table} role="region" aria-labelledby="pages-title" tabIndex={0}>
            <table style={{ maxWidth: 860 }}>
              <thead><tr><th scope="col">จำนวนหน้า</th><th scope="col" className={styles.num}>เว็บไซต์ (บาท)</th><th scope="col" className={styles.num}>รวม SEO</th><th scope="col" className={styles.num}>รวม SEO และร้านค้า</th></tr></thead>
              <tbody>
                {PAGE_COUNTS.map((pages) => (
                  <tr key={pages}><th scope="row">{pages} หน้า</th><td className={styles.num}>{baht(total(pages))}</td><td className={styles.num}>{baht(total(pages, ["seo"]))}</td><td className={styles.num}>{baht(total(pages, ["seo", "shop"]))}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="features-title">
          <h2 id="features-title">ราคาฟีเจอร์เสริม</h2>
          <div className={styles.table} role="region" aria-labelledby="features-title" tabIndex={0}>
            <table style={{ maxWidth: 860 }}>
              <thead><tr><th scope="col">ฟีเจอร์</th><th scope="col" className={styles.num}>เพิ่ม (บาท)</th></tr></thead>
              <tbody>{QUOTE_FEATURES.map((feature) => <tr key={feature.id}><th scope="row">{feature.label}<br /><span style={{ fontWeight: 400 }}>{feature.description}</span></th><td className={styles.num}>{baht(feature.price)}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="examples-title">
          <h2 id="examples-title">ตัวอย่างการคำนวณ</h2>
          <div className={styles.grid}>
            {EXAMPLES.map((example) => (
              <article className={styles.card} key={example.name}>
                <h3>{example.name}</h3>
                <p className={styles.price}><span>฿</span>{baht(total(example.pages, example.features))}</p>
                <p>{example.pages} หน้า {baht(total(example.pages))} บาท{example.features.map((id) => { const feature = QUOTE_FEATURES.find((f) => f.id === id); return feature ? ` + ${feature.label} ${baht(feature.price)}` : "" })}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>เป็นราคาประเมินจากสูตรเดียวกับ <Link href="/#calc">เครื่องคำนวณราคา</Link> ยืนยันขอบเขตงานก่อนเริ่มโปรเจกต์</p>
        </section>

        <section className={styles.section} aria-labelledby="hidden-title">
          <h2 id="hidden-title">ค่าใช้จ่ายที่หลายคนลืมนึกถึง</h2>
          <div className={styles.table} role="region" aria-labelledby="hidden-title" tabIndex={0}>
            <table style={{ maxWidth: 860 }}>
              <thead><tr><th scope="col">รายการ</th><th scope="col">ราคาโดยประมาณ</th></tr></thead>
              <tbody>
                <tr><th scope="row">โดเมน .com</th><td>ปีละประมาณ 600 บาท</td></tr>
                <tr><th scope="row">Hosting</th><td>ปีละ 2,000–5,000 บาท ถูกกว่านี้มักทำให้เว็บช้า</td></tr>
                <tr><th scope="row">SSL (กุญแจความปลอดภัย)</th><td>ส่วนใหญ่ฟรีมากับ Hosting</td></tr>
                <tr><th scope="row">ปลั๊กอินเสียเงิน</th><td>1,000–3,000 บาทต่อตัว เฉพาะเว็บที่ต้องใช้</td></tr>
              </tbody>
            </table>
          </div>
          <p className={styles.note}>ถ้าไม่อยากดูแลเอง เรามีบริการ <Link href="/services/website-care">ดูแลเว็บไซต์ WordPress รายเดือน</Link></p>
        </section>

        <section className={styles.section} aria-labelledby="market-title">
          <h2 id="market-title">ราคาทำเว็บไซต์ในตลาดต่างกันอย่างไร</h2>
          <div className={styles.prose}><p>ราคาทำเว็บไซต์ในไทยมีตั้งแต่หลักพันถึงหลักแสน เหมือนจ้างสร้างบ้าน บ้านห้องเดียวกับบ้านสามชั้นย่อมราคาไม่เท่ากัน ช่วงราคาด้านล่างมาจากประสบการณ์ของเรา ใช้เป็นแนวทางเบื้องต้น</p></div>
          <div className={styles.table} role="region" aria-labelledby="market-title" tabIndex={0}>
            <table>
              <thead><tr><th scope="col">งบ (บาท)</th><th scope="col">มักได้อะไร</th><th scope="col">ควรถามอะไรเพิ่ม</th></tr></thead>
              <tbody>{RANGES.map(([range, get, ask]) => <tr key={range}><th scope="row" style={{ whiteSpace: "nowrap" }}>{range}</th><td>{get}</td><td>{ask}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="compare-title">
          <h2 id="compare-title">6 คำถามไว้เทียบใบเสนอราคา</h2>
          <ol className={styles.numbered}>
            <li>ราคานี้รวมกี่หน้า และแก้ไขงานได้กี่ครั้ง</li>
            <li>ดีไซน์ออกแบบใหม่ หรือปรับจากธีมสำเร็จรูป</li>
            <li>โดเมนและ Hosting จดในชื่อใคร ย้ายออกได้ไหม</li>
            <li>รวม SEO พื้นฐาน หน้านโยบายความเป็นส่วนตัว และการขอความยินยอมคุกกี้หรือยัง</li>
            <li>หลังส่งมอบดูแลกี่เดือน และหลังจากนั้นคิดค่าดูแลอย่างไร</li>
            <li>แก้ข้อความและรูปเองได้ไหม มีสอนใช้งานหรือเปล่า</li>
          </ol>
          <p className={styles.note}>อ่านต่อ: <Link href="/blog/jang-tham-web-tong-ru-arai-kon-jai-ngern">สิ่งที่ควรรู้ก่อนจ่ายเงินจ้างทำเว็บ</Link></p>
        </section>

        <section className={`${styles.section} ${styles.prose}`} aria-labelledby="choose-title">
          <h2 id="choose-title">งบเท่านี้ ควรเริ่มแบบไหน</h2>
          <p><strong>ยังไม่แน่ใจและงบไม่เกิน 15,000 บาท:</strong> เริ่มจากหน้าเดียวหรือสองหน้าที่บอกชัดว่าคุณทำอะไร ราคาเท่าไร และติดต่ออย่างไร แล้วค่อยเพิ่มหน้าเมื่อเริ่มมีลูกค้าจากเว็บ</p>
          <p><strong>อยากให้ลูกค้าค้นเจอจาก Google:</strong> เผื่องบ 20,000 ถึง 30,000 บาท เพราะต้องมีหน้าบริการแยกตามสิ่งที่ลูกค้าค้น และวางโครงสร้าง SEO ตั้งแต่แรก ดูตัวอย่างที่ <Link href="/services/corporate-website">รับทำเว็บไซต์บริษัท</Link></p>
          <p><strong>อยากขายของบนเว็บ:</strong> เผื่องบ 35,000 บาทขึ้นไป รวมค่าถ่ายรูปสินค้าและค่าธรรมเนียมรับชำระเงิน ดูรายละเอียดที่ <Link href="/services/ecommerce-website">รับทำเว็บไซต์ร้านค้าออนไลน์</Link></p>
        </section>

        <section className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title">คำถามเรื่องราคาที่พบบ่อย</h2>
          <div className={styles.faq}>{FAQS.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </section>

        <section className={styles.cta}>
          <div>
            <h2>อยากได้ราคาที่ตรงกับเว็บคุณ?</h2>
            <p>เล่าสั้น ๆ ว่าอยากได้เว็บแบบไหน เราประเมินราคาให้ฟรี</p>
          </div>
          <Link className={styles.primary} href="/#contact">ขอใบประเมินราคา <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </section>
      </main>
      <StudioFooter />
    </div>
  )
}
