type Router = { push: (href: string) => void }

/** Sends plain clicks on same-site links in rendered markup through the Next.js router. */
export function routeInternalLinks(root: HTMLElement, router: Router) {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target instanceof Element ? event.target.closest("a") : null
    const href = link?.getAttribute("href")
    if (!link || link.target || !href?.startsWith("/")) return
    event.preventDefault()
    router.push(href)
  }
  root.addEventListener("click", onClick)
  return () => root.removeEventListener("click", onClick)
}
