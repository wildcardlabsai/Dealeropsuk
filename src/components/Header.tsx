import { useEffect, useState } from 'react'
import Logo from './Logo'
import { ArrowRight, ChevronDown, Close, Menu } from './Icons'
import { nav } from '../config/site'
import { openDemo } from './demo'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  const close = () => setOpen(false)

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}${open ? ' header--open' : ''}`}>
      <div className="header__inner">
        <a href="#top" className="header__logo" aria-label="DealerOps home" onClick={close}>
          <Logo />
        </a>

        <nav className="header__nav" aria-label="Main">
          <ul className="header__menu">
            {nav.map((item) => (
              <li key={item.label} className={`header__item${item.children ? ' has-children' : ''}`}>
                <a href={item.href} className="header__link">
                  {item.label}
                  {item.children && <ChevronDown className="header__chev" />}
                </a>
                {item.children && (
                  <ul className="header__dropdown">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a href={c.href}>{c.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a href="#login" className="header__login">
            Log in
          </a>
          <a href="#demo" className="btn btn--primary header__demo" onClick={openDemo}>
            Book a Demo <ArrowRight />
          </a>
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
                          <a href={c.href} onClick={close}>
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <a href={item.href} className="mobile-menu__link" onClick={close}>
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
        <div className="mobile-menu__actions">
          <a href="#login" className="btn btn--outline" onClick={close}>
            Log in
          </a>
          <a
            href="#demo"
            className="btn btn--primary"
            onClick={(e) => {
              close()
              openDemo(e)
            }}
          >
            Book a Demo <ArrowRight />
          </a>
        </div>
      </div>
    </header>
  )
}
