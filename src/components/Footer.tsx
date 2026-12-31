import Logo from './Logo'
import { ArrowRight, Facebook, Instagram, LinkedIn, Mail, Phone, Pin, YouTube } from './Icons'
import { contact, social } from '../config/site'
import { footerColumns } from '../content/nav'
import { Link } from '../router/router'
import './Footer.css'

const year = new Date().getFullYear()

const socials = [
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedIn },
  { key: 'youtube', label: 'YouTube', Icon: YouTube },
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
] as const

export default function Footer() {
  const activeSocials = socials.filter((s) => social[s.key])
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Link to="/" aria-label="DealerSuite home">
            <Logo />
          </Link>
          <p>The dealership platform for independent car dealers.</p>
          {activeSocials.length > 0 && (
            <ul className="footer__social">
              {activeSocials.map(({ key, label, Icon }) => (
                <li key={key}>
                  <a href={social[key]} aria-label={`DealerSuite on ${label}`} rel="noopener noreferrer" target="_blank">
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="footer__cols" aria-label="Footer">
          {footerColumns.map((c) => (
            <div key={c.title} className="footer__col">
              <h2>{c.title}</h2>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <Link to={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer__contact">
          {contact.phone && (
            <a href={contact.phoneHref}>
              <Phone />
              {contact.phone}
            </a>
          )}
          {contact.email && (
            <a href={`mailto:${contact.email}`}>
              <Mail />
              {contact.email}
            </a>
          )}
          <Link to="/contact">
            <Mail />
            Contact us
          </Link>
          <span>
            <Pin />
            {contact.location}
          </span>
          <Link to="/book-a-demo" className="footer__demo">
            Book a Demo <ArrowRight />
          </Link>
        </div>
      </div>
      <div className="footer__legal">
        <div className="footer__legal-inner">
          <span>© {year} DealerSuite. All rights reserved.</span>
          <span>DealerSuite is a software provider and does not sell vehicles or arrange finance.</span>
        </div>
      </div>
    </footer>
  )
}
