import "./studio.css"
import { footerMarkup, shellMarkup } from "./shell-markup"
import { StudioFooterClient, StudioNavClient } from "./studio-shell"

/** `here` is the page name shown in the phone bar; `active` highlights an entry of the site navigation. */
export function StudioNav({ here, active }: { here: string; active?: string }) {
  return <StudioNavClient html={shellMarkup({ here, active })} />
}

export function StudioFooter() {
  return <StudioFooterClient html={footerMarkup()} />
}
