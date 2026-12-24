"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { initHome } from "./home-script"
import { routeInternalLinks } from "./route-links"

/** Starts the homepage behaviour on the server-rendered markup, and undoes it when the page is left. */
export function HomeBoot({ rootId }: { rootId: string }) {
  const router = useRouter()

  useEffect(() => {
    const root = document.getElementById(rootId)
    if (!root) return
    const pristine = root.innerHTML
    const stop = initHome(root)
    const stopLinks = routeInternalLinks(root, router)
    return () => {
      stopLinks()
      stop()
      root.className = "w27"
      root.innerHTML = pristine
    }
  }, [rootId, router])

  return null
}
