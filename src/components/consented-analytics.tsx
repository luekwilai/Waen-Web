"use client"

import { useSyncExternalStore } from "react"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { onConsentChange, readConsent } from "@/lib/cookie-consent"

// Nothing is measured until the visitor accepts all cookies.
export function ConsentedAnalytics() {
  const consent = useSyncExternalStore(onConsentChange, readConsent, () => null)
  if (consent !== "all") return null

  // Events are checked again on sending, in case the answer changes in another tab.
  return (
    <>
      <Analytics beforeSend={(event) => (readConsent() === "all" ? event : null)} />
      <SpeedInsights beforeSend={(event) => (readConsent() === "all" ? event : null)} />
    </>
  )
}
