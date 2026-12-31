import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import CtaBanner from '../components/ui/CtaBanner'
import { Link } from '../router/router'
import { ArrowRight, Layers, Users, Shield, Search } from '../components/Icons'
import './pages.css'
import './About.css'

const problems = [
  { title: 'Information in too many places', text: 'Stock in a spreadsheet, costs on paper, enquiries in several inboxes and adverts managed separately — each one slightly out of step with the others.' },
  { title: 'Time spent re-entering details', text: 'The same vehicle details typed into a website, an advertising portal, a sales invoice and a warranty form.' },
  { title: 'Enquiries that slip through', text: 'When enquiries arrive by phone, email and forms to different people, it is hard to see what has been followed up.' },
  { title: 'Unclear profitability', text: 'Without costs and sales in one place, knowing the true margin on a vehicle often waits until the accounts are done.' },
]

const principles = [
  { icon: Users, title: 'Built for independents', text: 'We design for small, capable teams — not for large franchise groups with dedicated IT departments.' },
  { icon: Layers, title: 'Connected by default', text: 'Each part of DealerSuite shares information with the others, so work done once is reused everywhere.' },
  { icon: Search, title: 'Clear and practical', text: 'Software should make a busy day simpler. We favour clear screens and sensible workflows over feature lists.' },
  { icon: Shield, title: 'Honest about what we do', text: 'We are clear about what DealerSuite does today, what is in development and what depends on third parties.' },
]

export default function About() {
  return (
    <>
      <PageHero
        layout="split"
        image={{ src: '/images/about-showroom.webp', alt: 'Used cars displayed inside a modern dealership showroom' }}
        crumbs={[{ label: 'About' }]}
        eyebrow="About DealerSuite"
        title={
          <>
            Technology built around the way <em>independent dealers work.</em>
          </>
        }
        lead="DealerSuite is a UK automotive technology platform for independent used car dealerships. We build the software; dealers run the business."
        actions={
          <Link to="/book-a-demo" className="btn btn--primary">
            Book a Demo <ArrowRight />
          </Link>
        }
      />

      <section className="section" aria-labelledby="ab-purpose">
        <div className="wrap split split--top">
          <SectionHead id="ab-purpose" eyebrow="Our purpose" title="To give independent dealers one connected place to run their business." />
          <div className="prose">
            <p>
              Independent dealerships are the backbone of the UK used car market. They know their stock, their customers and their local area — but the
              software available to them is often fragmented, designed for much larger businesses, or both.
            </p>
            <p>
              DealerSuite exists to change that. We are building a platform that brings together stock management, a bespoke dealership website, advertising,
              customer enquiries, sales, finance information, warranties and reporting, so that the information a dealer captures once can be used across
              the whole business.
            </p>
            <p>
              DealerSuite is a technology provider. We do not buy or sell vehicles, and we do not arrange finance. Our job is to give dealers better tools.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="ab-problems">
        <div className="wrap">
          <SectionHead
            id="ab-problems"
            tone="light"
            eyebrow="The problems we’re solving"
            title="Running a dealership shouldn’t mean running five systems."
            lead="Talk to independent dealers and the same frustrations come up again and again."
          />
          <ul className="caps caps--4">
            {problems.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="ab-why">
        <div className="wrap split">
          <figure className="photo photo--tall ab-photo">
            <img src="/images/contact-showroom.webp" alt="A row of vehicles under showroom lighting" loading="lazy" />
          </figure>
          <div>
            <SectionHead id="ab-why" eyebrow="Why connected software" title="When everything is connected, the whole dealership works better." />
            <div className="prose ab-prose">
              <p>
                A vehicle touches almost every part of a dealership: it is bought, prepared, priced, photographed, advertised, enquired about, test driven,
                sold, financed and covered by a warranty. Each step creates information that the next step needs.
              </p>
              <p>
                When those steps happen in separate tools, people become the integration — copying, checking and chasing. When they happen in one platform,
                the information simply flows, and the team can spend their time on customers instead of admin.
              </p>
            </div>
            <Link to="/platform" className="arrow-link">
              See how the platform connects <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--pale" aria-labelledby="ab-principles">
        <div className="wrap">
          <SectionHead id="ab-principles" eyebrow="How we work" title="The principles behind DealerSuite." />
          <div className="aud ab-principles">
            {principles.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section ab-vision" aria-labelledby="ab-vision">
        <div className="wrap">
          <p className="eyebrow">Our vision</p>
          <h2 id="ab-vision">
            A more connected dealership experience — for dealers <em>and</em> the customers who buy from them.
          </h2>
          <p>
            We believe independent dealers deserve software as good as the service they give their customers. Every part of DealerSuite is shaped by that
            idea, and by the dealers who tell us what would make their day easier.
          </p>
        </div>
      </section>

      <CtaBanner title="See what DealerSuite could do for you." text="Arrange a no-obligation demonstration and tell us how your dealership works." />
    </>
  )
}
