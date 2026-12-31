import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import CtaBanner from '../components/ui/CtaBanner'
import { Link } from '../router/router'
import { articles } from '../content/articles'
import { faqs, websiteFaqs } from '../content/faqs'
import { ArrowRight, FileText, Info } from '../components/Icons'
import './pages.css'
import './Resources.css'

export default function Resources() {
  const [lead, ...rest] = articles
  return (
    <>
      <PageHero
        layout="text"
        crumbs={[{ label: 'Resources' }]}
        eyebrow="Resources"
        title={
          <>
            Practical guides for <em>independent dealers.</em>
          </>
        }
        lead="Straightforward advice on dealership software, stock, enquiries, profitability and your online presence — plus answers to common questions about DealerSuite."
      />

      <section className="section" aria-labelledby="res-latest">
        <div className="wrap">
          <h2 id="res-latest" className="sr-only">
            Guides
          </h2>
          <Link to={`/resources/${lead.slug}`} className="res-lead">
            <figure>
              <img src={lead.image} alt={lead.imageAlt} />
            </figure>
            <div>
              <p className="res-meta">
                <span>{lead.category}</span> {lead.readTime}
              </p>
              <h3>{lead.title}</h3>
              <p>{lead.description}</p>
              <span className="arrow-link">
                Read the guide <ArrowRight />
              </span>
            </div>
          </Link>

          <ul className="res-grid">
            {rest.map((a) => (
              <li key={a.slug}>
                <Link to={`/resources/${a.slug}`} className="res-card">
                  <figure>
                    <img src={a.image} alt={a.imageAlt} loading="lazy" />
                  </figure>
                  <p className="res-meta">
                    <span>{a.category}</span> {a.readTime}
                  </p>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/resources/faqs" className="res-card res-card--faq">
                <Info />
                <p className="res-meta">
                  <span>FAQs</span> {faqs.length + websiteFaqs.length} questions
                </p>
                <h3>DealerSuite FAQs</h3>
                <p>Answers to common questions about the platform, websites, integrations and getting started.</p>
                <span className="arrow-link arrow-link--light">
                  Read the FAQs <ArrowRight />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--pale section--tight" aria-labelledby="res-more">
        <div className="wrap res-more">
          <FileText />
          <SectionHead
            id="res-more"
            title="More guides are on the way."
            lead="Is there a topic you’d like us to cover? Let us know and we’ll consider it for a future guide."
          />
          <Link to="/contact?enquiry=general" className="btn btn--primary">
            Suggest a Topic <ArrowRight />
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
