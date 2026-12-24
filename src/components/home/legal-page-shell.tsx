import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, Mail, MessageCircle } from "lucide-react"
import { StudioFooter, StudioNav } from "@/components/studio/studio-frame"
import styles from "@/components/marketing/landing.module.css"

type LegalPageShellProps = {
  eyebrow: string
  title: string
  summary: string
  lastUpdated: string
  children: ReactNode
}

export function LegalPageShell({ eyebrow, title, summary, lastUpdated, children }: LegalPageShellProps) {
  return (
    <div className={styles.page}>
      <StudioNav here="ข้อมูลกฎหมาย" />
      <main className={styles.main}>
        <nav className={styles.breadcrumb} aria-label="เส้นทางนำทาง">
          <Link href="/"><ArrowLeft size={18} aria-hidden="true" /> กลับหน้าแรก</Link>
          <Link href="/privacy-policy">นโยบายความเป็นส่วนตัว</Link>
          <Link href="/terms-of-use">เงื่อนไขการใช้งาน</Link>
        </nav>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={styles.lead}>{summary}</p>
          <p className={styles.note}>อัปเดตล่าสุด: {lastUpdated}</p>
        </header>
        <article className="max-w-[46em] space-y-10 text-[17px]">{children}</article>
        <section className={styles.cta}>
          <div>
            <p className={styles.eyebrow}>Contact for privacy requests</p>
            <h2>สอบถามหรือใช้สิทธิด้านข้อมูลส่วนบุคคล</h2>
            <p>ติดต่อเราได้โดยตรงทางอีเมลหรือ LINE</p>
          </div>
          <div className={styles.actions}>
            <a className={styles.primary} href="mailto:thawatsak28@gmail.com"><Mail size={18} aria-hidden="true" /> thawatsak28@gmail.com</a>
            <a className={styles.primary} href="https://line.me/ti/p/~thawatsak" target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> LINE: thawatsak</a>
          </div>
        </section>
      </main>
      <StudioFooter />
    </div>
  )
}
