import SectionHead from '../ui/SectionHead'
import { Link } from '../../router/router'
import { ArrowRight } from '../Icons'
import { onboardingSteps } from '../../content/home'
import './Onboarding.css'

export default function Onboarding() {
  return (
    <section className="section section--pale onb" aria-labelledby="onb-title">
      <div className="wrap onb__grid">
        <div>
          <SectionHead
            id="onb-title"
            eyebrow="Onboarding"
            title="Getting started with DealerSuite."
            lead="Moving to new dealership software should not mean starting from scratch on your own. Onboarding and setup support can be provided to help you configure the platform and bring your information across."
          />
          <p className="onb__note">
            The scope and timing of onboarding are agreed with each dealership, based on your stock, existing systems and website requirements.
          </p>
          <Link to="/book-a-demo" className="btn btn--primary">
            Book a Demo <ArrowRight />
          </Link>
        </div>
        <ol className="onb__steps">
          {onboardingSteps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <span className="onb__num">{i + 1}</span>
              <div>
                <h3>
                  <Icon /> {title}
                </h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
