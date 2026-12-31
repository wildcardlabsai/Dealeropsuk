import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import CtaBanner from '../components/ui/CtaBanner'
import { BrowserFrame, SiteDesktop, SiteMobile } from '../components/sites/DealerSites'
import { Link } from '../router/router'
import { ArrowRight, Check, Info } from '../components/Icons'
import { siteExampleByKey, siteExamples } from '../content/siteExamples'
import './pages.css'
import './WebsiteExample.css'

/** Full-size preview of one fictional example dealership website. */
export default function WebsiteExample({ site }: { site: string }) {
  const ex = siteExampleByKey(site)!
  const others = siteExamples.filter((s) => s.key !== ex.key)
  return (
    <>
      <PageHero
        layout="text"
        crumbs={[{ label: 'Websites', to: '/websites' }, { label: 'Examples', to: '/websites#examples' }, { label: ex.name }]}
        eyebrow={`Example design · ${ex.style}`}
        title={ex.name}
        lead={ex.text}
      />

      <div className="wex-fict" role="note">
        <div className="wrap">
          <Info aria-hidden="true" />
          <p>
            <b>{ex.name} is a fictional dealership.</b> This design was created by DealerSuite to demonstrate the bespoke
            website service. The business, vehicles, prices and details shown do not exist.
          </p>
        </div>
      </div>

      <section className="section section--pale wex-preview" aria-labelledby="wex-desktop">
        <div className="wrap">
          <h2 id="wex-desktop" className="wex-label">
            Desktop preview
          </h2>
          <BrowserFrame url={`${ex.key}-example.dealersuite.demo`} className="wex-browser">
            <SiteDesktop site={ex.key} />
          </BrowserFrame>
        </div>
      </section>

      <section className="section" aria-labelledby="wex-design">
        <div className="wrap wex-detail">
          <div className="wex-phone-col">
            <p className="wex-label">Mobile preview</p>
            <div className="phone wex-phone">
              <div className="phone__screen">
                <SiteMobile site={ex.key} />
              </div>
            </div>
          </div>
          <div>
            <SectionHead id="wex-design" eyebrow="Design approach" title="Why it looks the way it does." lead={ex.suits} />
            <dl className="wex-specs">
              {ex.design.map((d) => (
                <div key={d.label}>
                  <dt>{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="wex-h3">What this design prioritises</h3>
            <ul className="ticks">
              {ex.priorities.map((p) => (
                <li key={p}>
                  <Check aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
            <p className="wex-connected">
              Like every DealerSuite website, this design is intended to draw its vehicles from the dealership’s DealerSuite
              stock records. <Link to="/websites">How bespoke websites work</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--pale" aria-labelledby="wex-more">
        <div className="wrap">
          <SectionHead id="wex-more" eyebrow="More examples" title="A different dealership, a different design." />
          <div className="wex-others">
            {others.map((o) => (
              <Link key={o.key} to={`/websites/examples/${o.key}`} className="wex-other">
                <BrowserFrame url={`${o.key}-example.dealersuite.demo`}>
                  <SiteDesktop site={o.key} />
                </BrowserFrame>
                <span className="wex-other__text">
                  <b>{o.name}</b>
                  <small>{o.style} · fictional example</small>
                  <span className="arrow-link">
                    View example <ArrowRight />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Imagine your dealership here."
        text="Book a demo to see the platform and talk through what you want from your own website."
      />
    </>
  )
}
