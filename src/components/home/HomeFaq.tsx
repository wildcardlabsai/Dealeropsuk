import SectionHead from '../ui/SectionHead'
import FaqList from '../ui/FaqList'
import { faqs } from '../../content/faqs'
import { Link } from '../../router/router'
import { ArrowRight } from '../Icons'

export default function HomeFaq() {
  return (
    <section className="section" aria-labelledby="faq-title" id="faqs">
      <div className="wrap split split--top faq-wrap">
        <div>
          <SectionHead
            id="faq-title"
            eyebrow="FAQs"
            title="Questions dealers ask us."
            lead="Straight answers about what DealerSuite is, how it works and how to get started. If your question is not here, just ask."
          />
          <div className="faq-side">
            <Link to="/resources/faqs" className="arrow-link">
              All FAQs <ArrowRight />
            </Link>
            <Link to="/contact" className="arrow-link">
              Ask a question <ArrowRight />
            </Link>
          </div>
        </div>
        <FaqList items={faqs} />
      </div>
    </section>
  )
}
