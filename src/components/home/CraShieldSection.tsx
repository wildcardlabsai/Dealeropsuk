import SectionHead from '../ui/SectionHead'
import { CraScreen, ScreenFrame } from '../mockups/Screens'
import { Link } from '../../router/router'
import { ArrowRight, Check, Scale } from '../Icons'
import { featureBySlug } from '../../content/features'
import './CraShieldSection.css'

const points = [
  'Enter a few details about the sale and the reported fault',
  'See the customer’s likely rights at that point in time',
  'See your likely position and sensible next steps as the dealer',
  'Keep a dated record of the case alongside the vehicle and customer',
]

/** Homepage introduction to CRA Shield. */
export default function CraShieldSection() {
  const f = featureBySlug('cra-shield')!
  return (
    <section className="section section--pale cra-home" aria-labelledby="cra-home-title">
      <div className="wrap cra-home__inner">
        <div className="cra-home__copy">
          <p className="cra-home__badge">
            <Scale aria-hidden="true" /> CRA Shield{f.availability && <span className="pill pill--in-development">{f.availability}</span>}
          </p>
          <SectionHead
            id="cra-home-title"
            eyebrow="Consumer Rights Act helper"
            title="Know where you stand when a customer reports a fault."
            lead="CRA Shield is designed to help dealers understand the Consumer Rights Act in the moment it matters — setting out both your position and your customer’s rights, in plain English."
          />
          <ul className="ticks cra-home__ticks">
            {points.map((p) => (
              <li key={p}>
                <Check aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
          <div className="cra-home__actions">
            <Link to="/features/cra-shield#try" className="btn btn--primary">
              Try the example <ArrowRight />
            </Link>
            <Link to="/features/cra-shield" className="arrow-link">
              About CRA Shield <ArrowRight />
            </Link>
          </div>
          <p className="cra-home__note">General guidance to support good decisions, not legal advice.</p>
        </div>
        <div className="cra-home__visual">
          <ScreenFrame title="DealerSuite — CRA Shield">
            <CraScreen />
          </ScreenFrame>
        </div>
      </div>
    </section>
  )
}
