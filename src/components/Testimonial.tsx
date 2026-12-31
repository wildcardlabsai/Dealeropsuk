import { LogoMark } from './Logo'
import { ArrowRight } from './Icons'
import { Link } from '../router/router'
import './Testimonial.css'

/**
 * Dark automotive statement band (formerly the mockup's testimonial).
 * A fictional customer quote was removed: add a genuine, authorised
 * testimonial here once one is available.
 */
export default function Testimonial() {
  return (
    <section className="testi" aria-labelledby="statement-title">
      <div className="testi__photo" aria-hidden="true">
        <img src="/images/rear-light.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="testi__inner">
        <div className="testi__body">
          <LogoMark className="testi__mark" />
          <h2 id="statement-title" className="testi__statement">
            Built for independent dealers.
          </h2>
          <p className="testi__text">
            Not a franchise-group system cut down to size. DealerSuite is designed around small teams, varied stock and
            owners who wear several hats.
          </p>
          <Link to="/about" className="testi__link">
            About DealerSuite <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}
