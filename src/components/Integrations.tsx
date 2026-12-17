import { integrations } from '../config/site'
import './Integrations.css'

/**
 * Text-based wordmark placeholders (not official partner artwork).
 * Swap in approved logo files once partner agreements and brand-usage
 * permissions are confirmed — see `integrations` in src/config/site.ts.
 */
function Wordmark({ name }: { name: string }) {
  switch (name) {
    case 'AutoTrader':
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
    <section className="integ" id="integrations" aria-labelledby="integ-title">
      <div className="integ__inner">
        <div className="integ__copy">
          <h2 id="integ-title" className="integ__label">
            Works with the tools you already use
          </h2>
          <p>Seamless integrations with leading automotive platforms and essential business tools.</p>
        </div>
        <ul className="integ__logos" aria-label="Integration partners">
          {integrations.map((i) => (
            <li key={i.name} title={i.name}>
              <Wordmark name={i.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
