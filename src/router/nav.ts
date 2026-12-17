import { useSyncExternalStore } from 'react'

/**
 * Minimal dependency-free client router.
 * Pages are also prerendered to static HTML at build time (scripts/prerender.mjs),
 * so every route works when opened directly.
 */

const listeners = new Set<() => void>()
let serverPath = '/'

export function setServerPath(path: string) {
  serverPath = path
}

export function normalise(path: string) {
  const p = path.split(/[?#]/)[0] || '/'
  return p.length > 1 ? p.replace(/\/+$/, '') : '/'
}

const isBrowser = typeof window !== 'undefined'
const getPath = () => (isBrowser ? normalise(window.location.pathname) : serverPath)

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}
const notify = () => listeners.forEach((l) => l())

if (isBrowser) {
  window.addEventListener('popstate', notify)
}

export function usePath() {
  return useSyncExternalStore(subscribe, getPath, getPath)
}

export function scrollToHash(hash: string, smooth = true) {
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  const el = id && document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  return !!el
}

export function navigate(to: string) {
  const url = new URL(to, window.location.href)
  if (url.origin !== window.location.origin) {
    window.location.href = to
    return
  }
  const samePage = normalise(url.pathname) === getPath()
  window.history.pushState({}, '', url.pathname + url.search + url.hash)
  if (!samePage) notify()
  // let the new page render before scrolling
  requestAnimationFrame(() => {
    if (url.hash && scrollToHash(url.hash, samePage)) return
    if (!samePage) window.scrollTo({ top: 0, behavior: 'auto' })
  })
}

