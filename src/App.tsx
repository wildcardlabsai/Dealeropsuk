import { useEffect, useRef } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { scrollToHash, usePath } from './router/nav'
import { matchRoute } from './routes'
import { applyHead, headFor } from './head'

export default function App() {
  const path = usePath()
  const route = matchRoute(path)
  const first = useRef(true)

  useEffect(() => {
    applyHead(headFor(route))
    if (first.current) {
      first.current = false
      if (window.location.hash) requestAnimationFrame(() => scrollToHash(window.location.hash, false))
      return
    }
    // move focus to the new page for keyboard and screen-reader users
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [route])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} key={route.path}>
        {route.render()}
      </main>
      <Footer />
    </>
  )
}
