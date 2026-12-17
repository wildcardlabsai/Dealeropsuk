import { Link } from '../router/router'
import { ArrowRight } from '../components/Icons'
import './NotFound.css'

const links = [
  ['Platform', '/platform'],
  ['Features', '/features'],
  ['Websites', '/websites'],
  ['Integrations', '/integrations'],
  ['Resources', '/resources'],
  ['Contact', '/contact'],
]

export default function NotFound() {
  return (
    <section className="nf">
      <div className="wrap nf__inner">
        <p className="nf__code" aria-hidden="true">
          404
        </p>
        <p className="eyebrow eyebrow--light">Page not found</p>
        <h1>This page has driven off.</h1>
        <p className="nf__lead">The page you’re looking for doesn’t exist or may have moved. Try one of these instead:</p>
        <div className="nf__actions">
          <Link to="/" className="btn btn--primary">
            Back to Home <ArrowRight />
          </Link>
          <Link to="/book-a-demo" className="btn btn--outline">
            Book a Demo
          </Link>
        </div>
        <ul className="nf__links">
          {links.map(([l, to]) => (
            <li key={to}>
              <Link to={to}>{l}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
