import type { MouseEvent } from 'react'

export const OPEN_DEMO_EVENT = 'dealerops:open-demo'

/** Click handler for any "Book a Demo" link: opens the demo request dialog. */
export function openDemo(e?: MouseEvent) {
  e?.preventDefault()
  window.dispatchEvent(new Event(OPEN_DEMO_EVENT))
}
