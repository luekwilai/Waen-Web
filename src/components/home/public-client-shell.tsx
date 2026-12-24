"use client"

import dynamic from "next/dynamic"

const CookieConsentBanner = dynamic(
  () => import("@/components/home/cookie-consent-banner").then((mod) => mod.CookieConsentBanner),
  { ssr: false }
)

export function PublicClientShell() {
  return <CookieConsentBanner />
}
