import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import FaqList from '../components/ui/FaqList'
import CtaBanner from '../components/ui/CtaBanner'
import { Link } from '../router/router'
import { faqs, websiteFaqs } from '../content/faqs'
import { ArrowRight } from '../components/Icons'
import './pages.css'

export default function ResourcesFaqs() {
  return (
    <>
      <PageHero
        layout="text"
        crumbs={[{ label: 'Resources', to: '/resources' }, { label: 'FAQs' }]}
        eyebrow="Frequently asked questions"
        title={
          <>
            DealerSuite <em>FAQs.</em>
          </>
        }
        lead="Honest answers about the platform, bespoke websites, integrations and getting started. Can’t find what you need? Get in touch and we’ll help."
        actions={
          <Link to="/contact" className="btn btn--outline">
            Ask a Question
          </Link>
        }
      />
      <section className="section" aria-labelledby="faq-platform">
        <div className="wrap split split--top faq-wrap">
          <SectionHead id="faq-platform" eyebrow="The platform" title="About DealerSuite" />
          <FaqList items={faqs} />
        </div>
      </section>
      <section className="section section--pale" aria-labelledby="faq-web">
        <div className="wrap split split--top faq-wrap">
          <div>
            <SectionHead id="faq-web" eyebrow="Websites" title="Bespoke dealership websites" />
            <Link to="/websites" className="arrow-link faq-web-link">
              Explore bespoke websites <ArrowRight />
            </Link>
          </div>
          <FaqList items={websiteFaqs} tone="pale" />
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
