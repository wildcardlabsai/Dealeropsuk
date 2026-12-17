import Logo from './Logo'
import { Facebook, Instagram, LinkedIn, Mail, Phone, Pin, YouTube } from './Icons'
import { contact, social } from '../config/site'
import './Footer.css'

const year = new Date().getFullYear()

const columns = [
  {
    title: 'Platform',
    links: [
      ['DMS Overview', '#platform'],
      ['Stock Management', '#features'],
      ['Sales & CRM', '#features'],
      ['Finance', '#features'],
      ['Warranties', '#features'],
      ['Reporting', '#platform'],
    ],
  },
  {
    title: 'Websites',
    links: [
      ['Bespoke Design', '#websites'],
      ['Website Features', '#websites'],
      ['Examples', '#websites-examples'],
      ['Process', '#websites'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About DealerOps', '#top'],
      ['Contact', '#contact'],
      ['Resources', '#testimonial'],
      ['Privacy Policy', '#privacy'],
      ['Terms & Conditions', '#terms'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner">
        <div className="footer__brand">
          <a href="#top" aria-label="DealerOps home">
            <Logo />
          </a>
          <p>The dealership platform for independent car dealers.</p>
          <ul className="footer__social">
            <li>
              <a href={social.linkedin} aria-label="DealerOps on LinkedIn">
                <LinkedIn />
              </a>
            </li>
            <li>
              <a href={social.youtube} aria-label="DealerOps on YouTube">
                <YouTube />
              </a>
            </li>
            <li>
              <a href={social.facebook} aria-label="DealerOps on Facebook">
                <Facebook />
              </a>
            </li>
            <li>
              <a href={social.instagram} aria-label="DealerOps on Instagram">
                <Instagram />
              </a>
            </li>
          </ul>
        </div>

        <nav className="footer__cols" aria-label="Footer">
          {columns.map((c) => (
            <div key={c.title} className="footer__col">
              <h2>{c.title}</h2>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <address className="footer__contact">
          <a href={contact.phoneHref}>
            <Phone />
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`}>
            <Mail />
            {contact.email}
          </a>
          <span>
            <Pin />
            {contact.location}
          </span>
        </address>
      </div>
      <div className="footer__legal">
        <div className="footer__legal-inner">
          <span>© {year} DealerOps. All rights reserved.</span>
          <span>Software for independent car dealers.</span>
        </div>
      </div>
    </footer>
  )
}
