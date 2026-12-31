import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import CtaBanner from '../components/ui/CtaBanner'
import { Link } from '../router/router'
import { comparison, packages, pricingFactors, pricingNote, type Cell } from '../content/pricing'
import { ArrowRight, Check, Info, Minus } from '../components/Icons'
import './pages.css'
import './Pricing.css'

function Value({ v }: { v: Cell }) {
  if (v === true)
    return (
      <>
        <Check className="pr-yes" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    )
  if (v === false)
    return (
      <>
        <Minus className="pr-no" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    )
  return <span className="pr-note">{v}</span>
}

export default function Pricing() {
  return (
    <>
      <PageHero
        layout="text"
        crumbs={[{ label: 'Pricing' }]}
        eyebrow="Pricing"
        title={
          <>
            A platform designed <em>around your dealership.</em>
          </>
        }
        lead="Every dealership is different, so DealerSuite is configured around what you need rather than sold as a one-size-fits-all bundle. We’ll recommend a package and give you a clear quotation once we understand your requirements."
        actions={
          <>
            <Link to="/contact?enquiry=general" className="btn btn--primary">
              Discuss Your Requirements <ArrowRight />
            </Link>
            <Link to="/book-a-demo" className="btn btn--outline">
              Book a Demo
            </Link>
          </>
        }
      />

      <section className="section" aria-labelledby="pr-factors">
        <div className="wrap">
          <SectionHead
            id="pr-factors"
            eyebrow="What affects pricing"
            title="Pricing that reflects your dealership."
            lead="Your quotation will depend on a few practical factors:"
          />
          <ol className="pr-factors">
            {pricingFactors.map((f, i) => (
              <li key={f.title}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--pale" aria-labelledby="pr-packages">
        <div className="wrap">
          <SectionHead
            id="pr-packages"
            align="center"
            eyebrow="Packages"
            title="Three ways to get started."
            lead={pricingNote}
          />
          <div className="pr-cards">
            {packages.map((p) => (
              <article key={p.name} className={`pr-card${p.highlight ? ' pr-card--hl' : ''}`}>
                {p.highlight && <span className="pr-card__flag">Most connected workflow</span>}
                <h3>{p.name}</h3>
                <p className="pr-card__summary">{p.summary}</p>
                <p className="pr-card__price">
                  Price on application
                  <small>Quoted after a conversation about your needs</small>
                </p>
                <p className="pr-card__ideal">
                  <b>Ideal for:</b> {p.idealFor}
                </p>
                <div className="pr-card__actions">
                  <Link to="/contact?enquiry=general" className={`btn ${p.highlight ? 'btn--primary' : 'btn--dark-outline'}`}>
                    Discuss Your Requirements
                  </Link>
                  <Link to="/book-a-demo" className="arrow-link">
                    Book a Demo <ArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pr-compare">
        <div className="wrap">
          <SectionHead id="pr-compare" eyebrow="Compare packages" title="What each package is designed to include." />
          <p className="pr-scroll-hint" aria-hidden="true">Swipe to compare packages →</p>
          <div className="pr-table-wrap">
            <table className="tbl pr-table">
              <caption className="sr-only">Package comparison. {pricingNote}</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {packages.map((p) => (
                    <th key={p.name} scope="col" className={p.highlight ? 'is-hl' : ''}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {comparison.map((g) => (
                <tbody key={g.group}>
                  <tr className="pr-group">
                    <th scope="colgroup" colSpan={4}>
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className={packages[i].highlight ? 'is-hl' : ''}>
                          <Value v={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <aside className="notebox pr-notice">
            <Info />
            <div>
              <strong>Subject to final commercial configuration</strong>
              <p>
                DealerSuite pricing has not been finalised. Package names, contents and the comparison above are illustrative and may change. Your quotation
                will confirm exactly what is included before you commit to anything.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner
        title="Let’s find the right setup for your dealership."
        text="Tell us about your stock, team and website, and we’ll talk you through the options."
        secondary={{ label: 'Discuss Your Requirements', to: '/contact?enquiry=general' }}
      />
    </>
  )
}
