import { useRef, useState, type KeyboardEvent } from 'react'
import SectionHead from '../ui/SectionHead'
import { AppScreen, FinanceScreen, ScreenFrame } from '../mockups/Screens'
import { Link } from '../../router/router'
import { ArrowRight } from '../Icons'
import { features } from '../../content/features'
import { featureIcons } from '../featureIcon'
import './PlatformPreview.css'

/**
 * Module-by-module look at the software. Each tab shows that module's own
 * (illustrative) interface and links to its feature page. The dashboard is not
 * repeated here because it already appears in the page hero.
 */
export default function PlatformPreview({
  title = 'Explore the modules.',
  lead = 'Each part of DealerSuite has its own workspace, built on the same records. Choose a module to see an example of its interface.',
}: {
  title?: string
  lead?: string
}) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const next = (active + d + features.length) % features.length
    setActive(next)
    refs.current[next]?.focus()
  }
  const f = features[active]
  return (
    <section className="section section--navy-glow pprev" aria-labelledby="pprev-title">
      <div className="wrap">
        <SectionHead id="pprev-title" tone="light" eyebrow="Inside the software" title={title} lead={lead} />
        <div className="pprev__body">
          <div className="pprev__tabs" role="tablist" aria-label="DealerSuite modules" aria-orientation="vertical" onKeyDown={onKey}>
            {features.map((t, i) => {
              const Icon = featureIcons[t.icon]
              return (
                <button
                  key={t.slug}
                  ref={(el) => {
                    refs.current[i] = el
                  }}
                  role="tab"
                  id={`pprev-tab-${t.slug}`}
                  aria-selected={i === active}
                  aria-controls="pprev-panel"
                  tabIndex={i === active ? 0 : -1}
                  className={`pprev__tab${i === active ? ' is-active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <b>
                    <Icon aria-hidden="true" /> {t.name}
                  </b>
                  <small>{t.short}</small>
                </button>
              )
            })}
          </div>
          <div id="pprev-panel" role="tabpanel" aria-labelledby={`pprev-tab-${f.slug}`} className="pprev__panel">
            <ScreenFrame key={f.slug} title={`DealerSuite — ${f.name}`}>
              {f.slug === 'finance' ? <FinanceScreen /> : <AppScreen screen={f.screen} />}
            </ScreenFrame>
            <Link to={`/features/${f.slug}`} className="arrow-link arrow-link--light pprev__more">
              Explore {f.name} <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
