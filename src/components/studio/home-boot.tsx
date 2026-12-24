"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { initHome } from "./home-script"
import { routeInternalLinks } from "./route-links"

/**
 * Lands on the section named in the URL. The script changes the height of the sections above it
 * after the browser has already jumped, so stay on target until the layout settles or the visitor moves.
 */
function landOnHash(root: HTMLElement) {
  const id = decodeURIComponent(window.location.hash.slice(1))
  const target = id ? document.getElementById(id) : null
  const entry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
  if (!target || !root.contains(target) || entry?.type === "reload") return () => {}
  const land = () => target.scrollIntoView({ behavior: "instant" })
  const observer = new ResizeObserver(land)
  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const
  const release = () => {
    observer.disconnect()
    window.clearTimeout(timer)
    inputs.forEach((name) => window.removeEventListener(name, release))
  }
  const timer = window.setTimeout(release, 3000)
  inputs.forEach((name) => window.addEventListener(name, release, { passive: true }))
  land()
  observer.observe(root)
  return release
}

/** Starts the homepage behaviour on the server-rendered markup, and undoes it when the page is left. */
export function HomeBoot({ rootId }: { rootId: string }) {
  const router = useRouter()

  useEffect(() => {
    const root = document.getElementById(rootId)
    if (!root) return
    const pristine = root.innerHTML
    const stop = initHome(root)
    const stopLinks = routeInternalLinks(root, router)
    const release = landOnHash(root)
    return () => {
      release()
      stopLinks()
      stop()
      root.className = "w27"
      root.innerHTML = pristine
    }
  }, [rootId, router])

  return null
}
