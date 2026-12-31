import LaptopMockup from './LaptopMockup'
import DealerDashboard from './DealerDashboard'
import { ArrowRight, CheckCircle } from './Icons'
import { Link } from '../router/router'
import './Hero.css'

const benefits = ['Manage Stock', 'Sell More Cars', 'Save Time', 'Grow Your Business']

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light">The Dealership Platform</p>
          <h1 id="hero-title" className="hero__title">
            Run, manage and grow your dealership with <span>DealerSuite.</span>
          </h1>
          <p className="hero__lead">
            An integrated DMS, bespoke website and powerful integrations, built for independent car dealers.
          </p>
          <div className="hero__ctas">
            <Link to="/book-a-demo" className="btn btn--primary">
              Book a Demo <ArrowRight />
            </Link>
            <Link to="/platform" className="btn btn--outline">
              See the Platform
            </Link>
          </div>
          <ul className="hero__benefits">
            {benefits.map((b) => (
              <li key={b}>
                <CheckCircle />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <LaptopMockup variant="angled">
            <DealerDashboard />
          </LaptopMockup>
          <p className="hero__illus">Illustrative interface with demonstration data</p>
        </div>
      </div>
    </section>
  )
}
