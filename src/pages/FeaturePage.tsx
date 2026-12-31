import type { ReactNode } from 'react'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import CtaBanner from '../components/ui/CtaBanner'
import { AppScreen, FinanceScreen, ScreenFrame } from '../components/mockups/Screens'
import WarrantyCertificate from '../components/mockups/WarrantyCertificate'
import CraChecker from '../components/cra/CraChecker'
import { Link } from '../router/router'
import { features, type Feature } from '../content/features'
import { integrationByName, integrations, statusLabels } from '../content/integrations'
import { productStatusNote } from '../config/site'
import { featureIcons } from '../components/featureIcon'
import { ArrowRight, Check, Globe, Info, Link2, Pound } from '../components/Icons'
import './pages.css'
import './FeaturePage.css'

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="notebox">
      <Info />
      <div>
        <strong>{title}</strong>
        {children}
      </div>
    </aside>
  )
}

/** Extra, module-specific content shown between the capabilities and the story. */
function Extra({ f }: { f: Feature }) {
  if (f.slug === 'warranty-manager')
    return (
      <section className="section section--pale" aria-labelledby="fx-title">
        <div className="wrap">
          <SectionHead
            id="fx-title"
            eyebrow="Certificates and records"
            title="Branded certificates, created from the sale."
            lead="When a warranty is added to a sale, the certificate is designed to be generated from the information already held for the customer, the vehicle and the warranty package — with a unique reference for tracking."
          />
          <div className="fx-warranty">
            <WarrantyCertificate />
            <div>
              <h3 className="fx-h3">What each certificate is designed to show</h3>
              <ul className="ticks">
                {[
                  'Your dealership name and branding',
                  'A unique warranty reference',
                  'Customer and vehicle details',
                  'Package name, start and end dates',
                  'Mileage and claim limits',
                  'Covered components and exclusions',
                  'A statement that statutory rights are unaffected',
                ].map((t) => (
                  <li key={t}>
                    <Check /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Notice title="Warranties and consumer rights">
            <p>
              A voluntary dealer warranty is in addition to, and does not replace, a customer’s statutory rights under consumer law. Warranty products must be
              structured and described appropriately, and dealers remain responsible for the terms they offer. Warranty Manager is a tool for creating and
              recording warranties; it does not provide insurance or legal advice.
            </p>
          </Notice>
        </div>
      </section>
    )
  if (f.slug === 'finance')
    return (
      <section className="section section--pale" aria-labelledby="fx-title">
        <div className="wrap">
          <SectionHead
            id="fx-title"
            eyebrow="Where finance appears"
            title="Finance information wherever your customers need it."
            lead="The calculator above is illustrative: the APR and results are example figures only. Each dealership configures the finance information it displays."
          />
          <ul className="caps fx-places">
            <li className="is-blue">
              <Globe />
              <h3>On your website</h3>
              <p>Vehicle pages can show finance information and a supported calculator so buyers can explore example monthly costs.</p>
            </li>
            <li className="is-blue">
              <Pound />
              <h3>In the DMS</h3>
              <p>Work through illustrative figures with a customer while you build the deal, using the vehicle and price already on record.</p>
            </li>
            <li className="is-blue">
              <Link2 />
              <h3>With your finance partners</h3>
              <p>Where a supported integration exists, hand off to your chosen finance partner and keep track of progress.</p>
            </li>
          </ul>
          <Notice title="DealerSuite does not arrange finance">
            <p>
              DealerSuite is a software provider. It does not lend money, arrange or broker credit, or hold FCA authorisation to do so. Any regulated finance
              activity is carried out by the dealership and its finance partners under their own permissions. Calculators show illustrative figures only and
              are not a quotation or an offer of finance.
            </p>
          </Notice>
        </div>
      </section>
    )
  if (f.slug === 'stocksync') {
    const ads = integrations.filter((i) => i.category === 'advertising')
    const site = integrationByName('DealerSuite stock feed')?.status ?? 'enquire'
    return (
      <section className="section section--pale" aria-labelledby="fx-title">
        <div className="wrap split split--top">
          <SectionHead
            id="fx-title"
            eyebrow="Destinations"
            title="Honest about where StockSync can publish."
            lead="Your DealerSuite website is designed to display stock from your vehicle records. Third-party marketplaces each need their own agreement and technical access, so we show the current status of each rather than implying a live connection."
          />
          <div>
            <table className="tbl fx-status">
              <thead>
                <tr>
                  <th scope="col">Destination</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Your DealerSuite website</td>
                  <td>
                    <span className={`pill pill--${site}`}>{statusLabels[site]}</span>
                  </td>
                </tr>
                {ads.map((i) => (
                  <tr key={i.name}>
                    <td>{i.name}</td>
                    <td>
                      <span className={`pill pill--${i.status}`}>{statusLabels[i.status]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link to="/integrations" className="arrow-link fx-more">
              View the integrations directory <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    )
  }
  if (f.slug === 'cra-shield')
    return (
      <section className="section section--pale" id="try" aria-labelledby="cra-try">
        <div className="wrap">
          <SectionHead
            id="cra-try"
            eyebrow="Try an example"
            title="Where do you stand?"
            lead="Change the details below to see how the likely position of the dealer and the customer changes over time. This is a simplified illustration of how CRA Shield is designed to work; nothing you enter is stored or sent."
          />
          <CraChecker />
          <div className="cra-notices">
            <Notice title="General guidance, not legal advice">
              <p>
                CRA Shield summarises the Consumer Rights Act 2015 as it applies to used vehicles sold by a trader to a consumer in the UK. It does not
                give legal advice, and it does not decide who is right in a dispute. For complex or disputed cases, take advice from a qualified
                professional.
              </p>
            </Notice>
            <Notice title="Fair to both sides">
              <p>
                CRA Shield is designed to show the customer’s rights as clearly as the dealer’s position. It is intended to help dealers handle fault
                reports properly, not to help avoid obligations to customers.
              </p>
            </Notice>
          </div>
        </div>
      </section>
    )
  if (f.slug === 'reporting')
    return (
      <section className="section section--pale section--tight" aria-label="About the figures shown">
        <div className="wrap">
          <Notice title="Demonstration figures">
            <p>
              All charts and figures shown on this page are demonstration data for a fictional dealership. They are not customer results and do not
              represent a typical or expected outcome.
            </p>
          </Notice>
        </div>
      </section>
    )
  return null
}

export default function FeaturePage({ slug }: { slug: string }) {
  const f = features.find((x) => x.slug === slug)!
  const Icon = featureIcons[f.icon]
  const others = features.filter((x) => x.slug !== slug)
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Features', to: '/features' }, { label: f.name }]}
        eyebrow={f.name}
        title={f.title}
        lead={f.lead}
        actions={
          <>
            <Link to="/book-a-demo" className="btn btn--primary">
              Book a Demo <ArrowRight />
            </Link>
            <Link to="/platform" className="btn btn--outline">
              See the Platform
            </Link>
          </>
        }
        visual={
          <ScreenFrame>{f.slug === 'finance' ? <FinanceScreen interactive /> : <AppScreen screen={f.screen} />}</ScreenFrame>
        }
      />

      <section className="section" aria-labelledby="fp-caps">
        <div className="wrap">
          <div className="fp-caphead">
            <Icon className="fp-caphead__icon" />
            <SectionHead id="fp-caps" eyebrow="Capabilities" title={`What ${f.name} is designed to do.`} />
            {f.availability && <span className="pill pill--in-development">{f.availability}</span>}
          </div>
          <ul className="caps">
            {f.capabilities.map((c, i) => (
              <li key={c.title} className={i < 3 ? 'is-blue' : ''}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="status-note">
            <Info aria-hidden="true" /> {productStatusNote}
          </p>
        </div>
      </section>

      <Extra f={f} />

      <section className="section section--dark" aria-labelledby="fp-story">
        <div className="wrap">
          <div className="split split--top">
            <SectionHead id="fp-story" tone="light" eyebrow="Why it matters" title={f.story.heading} />
            <div className="prose">
              {f.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ol className="rail" style={{ ['--n' as string]: f.workflow.length }} aria-label={`${f.name} workflow`}>
            {f.workflow.map((w) => (
              <li key={w}>
                <b>{w}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="fp-more">
        <div className="wrap">
          <h2 id="fp-more" className="fp-more__title">
            Explore the other modules
          </h2>
          <nav className="pnav" aria-labelledby="fp-more">
            {others.map((o) => {
              const OIcon = featureIcons[o.icon]
              return (
                <Link key={o.slug} to={`/features/${o.slug}`}>
                  <OIcon /> {o.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </section>

      <CtaBanner title={`See ${f.name} in a DealerSuite demo.`} />
    </>
  )
}
