import { featuredIntegrations } from '../content/integrations'
import { Link } from '../router/router'
import { ArrowRight } from './Icons'
import './Integrations.css'

/**
 * Text-based wordmarks (not official partner artwork). Showing a name here does
 * not imply a live integration or partnership — see /integrations for status.
 */
function Wordmark({ name }: { name: string }) {
  switch (name) {
    case 'Auto Trader':
      return (
        <span className="wm wm--autotrader">
          <i aria-hidden="true" />
          AutoTrader
        </span>
      )
    case 'Motorway':
      return <span className="wm wm--motorway">Motorway</span>
    case 'Evolution Funding':
      return (
        <span className="wm wm--evolution">
          <i aria-hidden="true" />
          <span>
            Evolution
            <small>Funding</small>
          </span>
        </span>
      )
    case 'iVendi':
      return (
        <span className="wm wm--ivendi">
          <i aria-hidden="true" />
          iVendi
        </span>
      )
    default:
      return <span className="wm">{name}</span>
  }
}

export default function Integrations() {
  return (
    <section className="integ" aria-labelledby="integ-title">
      <div className="integ__inner">
        <div className="integ__copy">
          <h2 id="integ-title" className="integ__label">
            Designed to work with the tools you use
          </h2>
          <p>
            Built to connect with leading automotive platforms and business tools.{' '}
            <Link to="/integrations" className="integ__more">
              See integration status <ArrowRight />
            </Link>
          </p>
        </div>
        <ul className="integ__logos" aria-label="Automotive platforms DealerOps is designed to connect with">
          {featuredIntegrations.map((n) => (
            <li key={n} title={n}>
              <Wordmark name={n} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
