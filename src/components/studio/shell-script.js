// Menu, scroll progress and footer wordmark, shared by the homepage and the inner pages.

/** Four bars rise, links follow; on leaving, the bars lift away. Returns close(hash?). */
export function initMenu(root, { signal, calm }) {
  const menu = root.querySelector("#menu")
  const open = () => { menu.className = ""; menu.showModal(); void menu.offsetHeight; menu.classList.add("on") }
  const close = async (hash) => {
    if (!menu.open || menu.classList.contains("out")) return
    if (hash) { root.querySelector(hash)?.scrollIntoView({ behavior: "instant" }); history.replaceState(history.state, "", hash) }
    menu.classList.add("out")
    menu.classList.remove("on")
    await new Promise((done) => setTimeout(done, calm ? 0 : 860))
    menu.close()
    menu.className = ""
  }
  root.querySelector("#mb").onclick = open
  root.querySelector("#mx").onclick = () => close()
  menu.addEventListener("cancel", (event) => { event.preventDefault(); close() }, { signal })
  matchMedia("(min-width:901px)").addEventListener("change", (event) => { if (event.matches && menu.open) menu.close() }, { signal })
  return close
}

/** The logo's four bars fill as the page is read. Returns the update function. */
export function initProgress(root) {
  const groups = ["#prog i", "#tb .pg i"].map((selector) => [...root.querySelectorAll(selector)])
  return () => {
    const part = (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 4
    groups.forEach((bars) => bars.forEach((bar, i) => bar.style.setProperty("--p", Math.max(0, Math.min(1, part - i)))))
  }
}

/** Letters widen and lift under the pointer. */
export function initWordmark(root, calm) {
  const mark = root.querySelector("#wm")
  if (calm || !mark) return
  const letters = [...mark.children]
  mark.onpointermove = (event) => letters.forEach((letter) => {
    const box = letter.getBoundingClientRect()
    const near = Math.exp(-(((box.left + box.width / 2 - event.clientX) / (innerWidth * 0.16)) ** 2))
    letter.style.fontStretch = `${75 + 25 * near}%`
    letter.style.fontWeight = String(400 + 300 * near)
    letter.style.transform = `translateY(${-6 * near}%)`
  })
  mark.onpointerleave = () => letters.forEach((letter) => letter.removeAttribute("style"))
}
