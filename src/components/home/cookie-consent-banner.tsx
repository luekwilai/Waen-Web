"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import styles from "./cookie-consent-banner.module.css"

type CookieConsent = "essential" | "all"

const consentStorageKey = "waenweb-cookie-consent"

export function CookieConsentBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let saved: string | null = null
    try { saved = window.localStorage.getItem(consentStorageKey) } catch {}
    if (saved === "essential" || saved === "all") return

    // Ask once the visitor starts reading, so the first screen stays clear.
    const ask = () => {
      if (window.scrollY < window.innerHeight * 0.4) return
      setOpen(true)
      window.removeEventListener("scroll", ask)
    }
    window.addEventListener("scroll", ask, { passive: true })
    ask()
    return () => window.removeEventListener("scroll", ask)
  }, [])

  const save = (value: CookieConsent) => {
    try { window.localStorage.setItem(consentStorageKey, value) } catch {}
    setOpen(false)
  }

  if (!open) return null

  return (
    <section className={styles.card} aria-label="การใช้คุกกี้">
      <p>
        เราใช้คุกกี้ที่จำเป็น และอาจใช้คุกกี้วิเคราะห์เพื่อพัฒนาเว็บไซต์ <Link href="/privacy-policy">อ่านเพิ่มเติม</Link>
      </p>
      <div>
        <button type="button" onClick={() => save("essential")}>ใช้เฉพาะที่จำเป็น</button>
        <button type="button" onClick={() => save("all")}>ยอมรับทั้งหมด</button>
      </div>
    </section>
  )
}
