import { ArrowRight } from './Icons'
import { openDemo } from './demo'
import './FinalCTA.css'

export default function FinalCTA() {
  return (
    <section className="cta" id="demo" aria-labelledby="cta-title">
      <div className="cta__inner">
        <div>
          <h2 id="cta-title">Ready to see DealerOps in action?</h2>
          <p>Book a no-obligation demo and discover how the platform can work for your dealership.</p>
        </div>
        <a href="#demo" className="btn btn--white cta__btn" onClick={openDemo}>
          Book a Demo <ArrowRight />
        </a>
      </div>
    </section>
  )
}
