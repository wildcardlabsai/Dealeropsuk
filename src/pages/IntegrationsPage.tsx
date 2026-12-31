import { useState } from 'react'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import CtaBanner from '../components/ui/CtaBanner'
import { Link } from '../router/router'
import { categories, integrations, statusDescriptions, statusLabels, type IntegrationCategory, type IntegrationStatus } from '../content/integrations'
import { ArrowRight, Info } from '../components/Icons'
import './pages.css'
import './IntegrationsPage.css'

const statuses = Object.keys(statusLabels) as IntegrationStatus[]

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

export default function IntegrationsPage() {
  const [filter, setFilter] = useState<IntegrationCategory | 'all'>('all')
  const shown = categories.filter((c) => filter === 'all' || c.key === filter)
  return (
    <>
      <PageHero
        layout="text"
        crumbs={[{ label: 'Integrations' }]}
        eyebrow="Integrations"
        title={
          <>
            Connect the tools your dealership <em>already uses.</em>
          </>
        }
        lead="DealerSuite is designed to connect your dealership operations with the advertising, finance, business and website services you rely on. This directory shows the honest status of each connection."
        actions={
          <>
            <Link to="/contact?enquiry=integrations" className="btn btn--primary">
              Ask About an Integration <ArrowRight />
            </Link>
            <Link to="/book-a-demo" className="btn btn--outline">
              Book a Demo
            </Link>
          </>
        }
      />

      <section className="section section--tight int-legend" aria-labelledby="int-legend">
        <div className="wrap">
          <h2 id="int-legend" className="sr-only">
            What the statuses mean
          </h2>
          <dl className="int-legend__list">
            {statuses.map((s) => (
              <div key={s}>
                <dt>
                  <span className={`pill pill--${s}`}>{statusLabels[s]}</span>
                </dt>
                <dd>{statusDescriptions[s]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--pale" aria-labelledby="int-dir">
        <div className="wrap">
          <div className="int-head">
            <SectionHead id="int-dir" eyebrow="Integration directory" title="Integrations by category." />
            <div className="int-filter" role="group" aria-label="Filter by category">
              <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                All
              </button>
              {categories.map((c) => (
                <button key={c.key} type="button" aria-pressed={filter === c.key} onClick={() => setFilter(c.key)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {shown.map((c) => (
            <div key={c.key} className="int-cat">
              <div className="int-cat__head">
                <h3>{c.label}</h3>
                <p>{c.text}</p>
              </div>
              <ul className="int-grid">
                {integrations
                  .filter((i) => i.category === c.key)
                  .map((i) => (
                    <li key={i.name} className="int-card">
                      <div className="int-card__top">
                        <span className="int-card__mark" aria-hidden="true">
                          {initials(i.name)}
                        </span>
                        <span className={`pill pill--${i.status}`}>{statusLabels[i.status]}</span>
                      </div>
                      <h4>{i.name}</h4>
                      <p>{i.text}</p>
                      <small>{c.label}</small>
                    </li>
                  ))}
              </ul>
            </div>
          ))}

          <aside className="notebox int-note">
            <Info />
            <div>
              <strong>About these listings</strong>
              <p>
                Third-party names are shown for identification only and are trademarks of their respective owners. A listing does not mean a commercial
                partnership, approved API access or endorsement exists. Statuses are updated only once a connection has been confirmed; anything marked
                “Enquire” has not been confirmed and is discussed case by case.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="int-ask">
        <div className="wrap split">
          <SectionHead
            id="int-ask"
            eyebrow="Don’t see your tool?"
            title="Tell us what your dealership uses."
            lead="The services you rely on help shape what we build next. Let us know which advertising, finance or business tools matter to you and we’ll tell you honestly where things stand."
          />
          <div className="int-ask">
            <Link to="/contact?enquiry=integrations" className="btn btn--primary">
              Ask About an Integration <ArrowRight />
            </Link>
            <Link to="/features/stocksync" className="arrow-link">
              How StockSync handles advertising <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
