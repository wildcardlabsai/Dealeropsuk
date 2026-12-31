import { Link } from '../../router/router'
import { ArrowRight } from '../Icons'
import '../FinalCTA.css'

type Props = {
  title?: string
  text?: string
  action?: { label: string; to: string }
  secondary?: { label: string; to: string }
}

/** Bright blue conversion banner used at the foot of every page. */
export default function CtaBanner({
  title = 'Ready to see DealerSuite in action?',
  text = 'Book a no-obligation demo and discover how the platform can work for your dealership.',
  action = { label: 'Book a Demo', to: '/book-a-demo' },
  secondary,
}: Props) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta__inner">
        <div>
          <h2 id="cta-title">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta__actions">
          {secondary && (
            <Link to={secondary.to} className="btn cta__ghost">
              {secondary.label}
            </Link>
          )}
          <Link to={action.to} className="btn btn--white cta__btn">
            {action.label} <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}
