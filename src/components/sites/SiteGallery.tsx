import { useState } from 'react'
import { SiteShowcase } from './DealerSites'
import { siteExamples } from '../../content/siteExamples'
import { Link } from '../../router/router'
import { ArrowRight } from '../Icons'
import './SiteGallery.css'

/** Tabbed gallery of the three fictional example dealership websites. */
export default function SiteGallery({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [active, setActive] = useState(0)
  const ex = siteExamples[active]
  return (
    <div className={`sgal sgal--${tone}`}>
      <div className="sgal__tabs" role="tablist" aria-label="Example dealership websites">
        {siteExamples.map((s, i) => (
          <button
            key={s.key}
            role="tab"
            id={`sgal-tab-${s.key}`}
            aria-selected={i === active}
            aria-controls="sgal-panel"
            className={`sgal__tab${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <small>{String(i + 1).padStart(2, '0')}</small>
            <b>{s.name}</b>
            <span>{s.style}</span>
          </button>
        ))}
      </div>
      <div id="sgal-panel" role="tabpanel" aria-labelledby={`sgal-tab-${ex.key}`} className="sgal__panel" key={ex.key}>
        <SiteShowcase site={ex.key} />
        <p className="sgal__caption">
          <b>{ex.name}</b> — {ex.text} <span className="sgal__fict">Fictional dealership shown for demonstration.</span>
        </p>
        <Link to={`/websites/examples/${ex.key}`} className={`arrow-link${tone === 'dark' ? ' arrow-link--light' : ''} sgal__open`}>
          Open the full {ex.name} preview <ArrowRight />
        </Link>
      </div>
    </div>
  )
}
