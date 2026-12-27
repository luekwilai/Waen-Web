export type CookieConsent = "essential" | "all"

const storageKey = "waenweb-cookie-consent"
const changeEvent = "waenweb-cookie-consent-change"

// Holds the answer for this visit when the browser refuses to store it.
let current: CookieConsent | null = null

export function readConsent(): CookieConsent | null {
  try {
    const saved = window.localStorage.getItem(storageKey)
    if (saved === "essential" || saved === "all") return saved
  } catch {}
  return current
}

export function saveConsent(value: CookieConsent) {
  current = value
  try { window.localStorage.setItem(storageKey, value) } catch {}
  window.dispatchEvent(new Event(changeEvent))
}

export function onConsentChange(callback: () => void) {
  window.addEventListener(changeEvent, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(changeEvent, callback)
    window.removeEventListener("storage", callback)
  }
}
