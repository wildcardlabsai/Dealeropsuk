import { featuredIntegrations, integrationByName, statusLabels } from '../content/integrations'
import { Link } from '../router/router'
import { ArrowRight } from './Icons'
import './Integrations.css'

/**
 * Homepage integrations strip. Names are plain text (not partner logos) and each
 * shows its current status from src/content/integrations.ts. Showing a name
 * does not imply a live integration, partnership or API approval.
 */
export default function Integrations() {
  return (
    <section className="integ" aria-labelledby="integ-title">
      <div className="integ__inner">
        <div className="integ__copy">
          <h2 id="integ-title" className="integ__label">
            Connecting with the tools you use
          </h2>
          <p>
            DealerSuite is designed to connect with automotive platforms and business tools. Each connection has its own
            status.{' '}
            <Link to="/integrations" className="integ__more">
              See integration status <ArrowRight />
            </Link>
          </p>
        </div>
        <ul className="integ__logos" aria-label="Integrations and their current status">
          {featuredIntegrations.map((n) => {
            const status = integrationByName(n)?.status ?? 'enquire'
            return (
              <li key={n}>
                <span className="wm">{n}</span>
                <span className={`pill pill--${status} integ__pill`}>{statusLabels[status]}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
