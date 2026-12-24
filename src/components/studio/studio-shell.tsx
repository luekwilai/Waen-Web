"use client"

import { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { routeInternalLinks } from "./route-links"
import { initMenu, initProgress, initWordmark } from "./shell-script"

/** Navigation of the inner pages: logo row, desktop dock, phone bar, phone menu and phone actions. */
export function StudioNavClient({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const abort = new AbortController()
    const { signal } = abort
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches
    initMenu(root, { signal, calm })
    const setProgress = initProgress(root)
    const actions = root.querySelector<HTMLElement>("#act")
    let frame = 0
    const update = () => {
      frame = 0
      setProgress()
      const show = scrollY > innerHeight * 0.75 && document.documentElement.scrollHeight - scrollY - innerHeight > innerHeight * 0.6
      actions?.classList.toggle("on", show)
      actions?.querySelectorAll("a").forEach((link) => { link.tabIndex = show ? 0 : -1 })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener("scroll", schedule, { passive: true, signal })
    window.addEventListener("resize", schedule, { signal })
    const stopLinks = routeInternalLinks(root, router)
    update()
    return () => { abort.abort(); cancelAnimationFrame(frame); stopLinks() }
  }, [router])

  return <div ref={ref} className="w27 w27-nav" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
}

export function StudioFooterClient({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const root = ref.current
    if (!root) return
    initWordmark(root, matchMedia("(prefers-reduced-motion:reduce)").matches)
    return routeInternalLinks(root, router)
  }, [router])

  return <div ref={ref} className="w27" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
}
