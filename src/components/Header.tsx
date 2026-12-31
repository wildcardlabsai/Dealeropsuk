import { useEffect, useState } from 'react'
import Logo from './Logo'
import { ArrowRight, ChevronDown, Close, Menu } from './Icons'
import { nav } from '../content/nav'
import { appLoginUrl } from '../config/site'
import { Link } from '../router/router'
import { usePath } from '../router/nav'
import './Header.css'

const loginHref = appLoginUrl || '/contact?enquiry=support'

export default function Header() {
  const path = usePath()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [closedFor, setClosedFor] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menus when the route changes
  const [prevPath, setPrevPath] = useState(path)
  if (path !== prevPath) {
    setPrevPath(path)
    setOpen(false)
    setExpanded(null)
    setClosedFor(path)
  }
  useEffect(() => {
    ;(document.activeElement as HTMLElement | null)?.blur?.()
  }, [path])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const isActive = (to: string) => (to === '/' ? path === '/' : path === to || path.startsWith(to + '/'))
  const groupActive = (item: (typeof nav)[number]) =>
    isActive(item.to) || !!item.children?.some((c) => isActive(c.to.split('#')[0]))

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}${open ? ' header--open' : ''}`}>
      <div className="header__inner">
        <Link to="/" className="header__logo" aria-label="DealerSuite home">
          <Logo eager />
        </Link>

        <nav className="header__nav" aria-label="Main">
          <ul className="header__menu" onMouseLeave={() => setClosedFor(null)}>
            {nav.map((item) => (
              <li
                key={item.label}
                className={`header__item${item.children ? ' has-children' : ''}${closedFor === path && item.children ? ' is-suppressed' : ''}`}
                onMouseEnter={() => setClosedFor(null)}
              >
                <Link
                  to={item.to}
                  className={`header__link${groupActive(item) ? ' is-active' : ''}`}
                  aria-current={path === item.to ? 'page' : undefined}
                >
                  {item.label}
                  {item.children && <ChevronDown className="header__chev" />}
                </Link>
                {item.children && (
                  <div className={`header__dropdown${item.children.some((c) => c.text) ? ' header__dropdown--rich' : ''}`}>
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link to={c.to} aria-current={path === c.to ? 'page' : undefined}>
                            <b>{c.label}</b>
                            {c.text && <small>{c.text}</small>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <Link to={loginHref} className="header__login">
            Log in
          </Link>
          <Link to="/book-a-demo" className="btn btn--primary header__demo">
            Book a Demo <ArrowRight />
          </Link>
        </div>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <ul>
          <li>
            <Link to="/" className="mobile-menu__link">
              Home
            </Link>
          </li>
          {nav.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="mobile-menu__link"
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                  >
                    {item.label}
                    <ChevronDown className={expanded === item.label ? 'is-up' : ''} />
                  </button>
                  {expanded === item.label && (
                    <ul className="mobile-menu__sub">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link to={c.to}>{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link to={item.to} className="mobile-menu__link">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mobile-menu__actions">
          <Link to={loginHref} className="btn btn--outline">
            Log in
          </Link>
          <Link to="/book-a-demo" className="btn btn--primary">
            Book a Demo <ArrowRight />
          </Link>
        </div>
      </div>
    </header>
  )
}
