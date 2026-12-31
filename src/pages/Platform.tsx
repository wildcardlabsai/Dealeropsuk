import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import CtaBanner from '../components/ui/CtaBanner'
import { AppScreen, ScreenFrame } from '../components/mockups/Screens'
import DealerDashboard from '../components/DealerDashboard'
import { Link } from '../router/router'
import { features } from '../content/features'
import { featureIcons } from '../components/featureIcon'
import { ArrowRight, Building, Car, Check, Users, Layers, Search, Message, BarChart } from '../components/Icons'
import './pages.css'

const journey = [
  { title: 'Acquire', text: 'Create the vehicle record with purchase details.', to: '/features/stock-management' },
  { title: 'Prepare', text: 'Log preparation work and costs against it.', to: '/features/stock-management' },
  { title: 'Advertise', text: 'Publish to your website and supported channels.', to: '/features/stocksync' },
  { title: 'Engage', text: 'Enquiries arrive linked to the vehicle.', to: '/features/crm-sales' },
  { title: 'Sell', text: 'Manage test drives, deals, finance and paperwork.', to: '/features/crm-sales' },
  { title: 'Protect', text: 'Issue warranties and handle after-sale faults.', to: '/features/warranty-manager' },
  { title: 'Review', text: 'See profit, stock age and performance.', to: '/features/reporting' },
]

const closer = [
  {
    slug: 'stock-management',
    name: 'Stock Management',
    screen: 'stock' as const,
    text: 'One record per vehicle, with its specification, photographs, costs, price and history in a single view.',
  },
  {
    slug: 'crm-sales',
    name: 'CRM & Sales',
    screen: 'crm' as const,
    text: 'Enquiries linked to customers and vehicles, with next steps so nothing is left waiting for a reply.',
  },
]

const benefits = [
  { icon: Layers, title: 'Enter information once', text: 'Vehicle details, prices and photographs are reused across your website, adverts and paperwork instead of being retyped.' },
  { icon: Search, title: 'Find anything quickly', text: 'Vehicles, customers, deals and warranties are linked, so the full story is a click away rather than in another system.' },
  { icon: Message, title: 'Fewer missed enquiries', text: 'Enquiries land in one shared place with the vehicle attached, so the whole team can see what needs following up.' },
  { icon: BarChart, title: 'Know where you stand', text: 'Because costs, prices and sales live together, profitability and stock age are visible without building spreadsheets.' },
]

export default function Platform() {
  return (
    <>
      <PageHero
        layout="stacked"
        crumbs={[{ label: 'Platform' }]}
        eyebrow="The DealerSuite platform"
        title={
          <>
            Everything your dealership needs, <em>working together.</em>
          </>
        }
        lead="DealerSuite brings stock management, customer relationships, sales, finance, warranties and business reporting together in one connected dealership platform."
        actions={
          <>
            <Link to="/book-a-demo" className="btn btn--primary">
              Book a Demo <ArrowRight />
            </Link>
            <Link to="/features" className="btn btn--outline">
              Explore the Features
            </Link>
          </>
        }
        visual={
          <ScreenFrame className="sframe--hero">
            <DealerDashboard />
          </ScreenFrame>
        }
      />

      <section className="section" aria-labelledby="pl-intro">
        <div className="wrap split split--wide-right split--top">
          <SectionHead
            id="pl-intro"
            eyebrow="One connected system"
            title="Built around the vehicle, not around separate tools."
          />
          <div className="prose">
            <p>
              Most independent dealerships run on a patchwork: a spreadsheet for stock and costs, a portal for advertising, an inbox for enquiries, paper
              for sales and warranties, and an accountant who pieces it all together later.
            </p>
            <p>
              DealerSuite is designed to replace that patchwork with one platform. Each vehicle has a single record that the rest of the system works from —
              your website, advertising, enquiries, sales, finance information, warranties and reports all draw on the same information.
            </p>
            <ul className="ticks">
              <li>
                <Check /> One login for stock, customers, sales and reporting
              </li>
              <li>
                <Check /> Connected to your bespoke DealerSuite website
              </li>
              <li>
                <Check /> Designed for independent UK used car dealers
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="pl-journey">
        <div className="wrap">
          <SectionHead
            id="pl-journey"
            tone="light"
            eyebrow="The connected workflow"
            title="Follow a vehicle from forecourt to finished sale."
            lead="Every stage of a vehicle’s life in your dealership happens in DealerSuite, and each stage builds on the information captured in the last."
          />
          <ol className="rail" style={{ ['--n' as string]: journey.length }}>
            {journey.map((s) => (
              <li key={s.title}>
                <b>{s.title}</b>
                <span>{s.text}</span>
                <Link to={s.to}>Learn more →</Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--pale" aria-labelledby="pl-modules">
        <div className="wrap">
          <SectionHead
            id="pl-modules"
            eyebrow="Platform modules"
            title="Seven modules. One platform."
            lead="Each module handles one part of the dealership and shares its information with the others."
          />
          <ul className="modgrid">
            {features.map((f) => {
              const Icon = featureIcons[f.icon]
              return (
                <li key={f.slug}>
                  <Link to={`/features/${f.slug}`}>
                    <Icon className="modgrid__icon" />
                    {f.availability && <span className="pill pill--in-development">{f.availability}</span>}
                    <h3>{f.name}</h3>
                    <p>{f.short}</p>
                    <span className="arrow-link">
                      Explore {f.name} <ArrowRight />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section section--navy-glow" aria-labelledby="pl-closer">
        <div className="wrap">
          <SectionHead
            id="pl-closer"
            tone="light"
            eyebrow="A closer look"
            title="Beyond the dashboard."
            lead="The dashboard is the starting point. Day-to-day work happens in each module’s own workspace — here are two of them."
          />
          <div className="pl-closer">
            {closer.map((c) => (
              <article key={c.slug}>
                <ScreenFrame title={`DealerSuite — ${c.name}`}>
                  <AppScreen screen={c.screen} />
                </ScreenFrame>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <Link to={`/features/${c.slug}`} className="arrow-link arrow-link--light">
                  Explore {c.name} <ArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pl-benefits">
        <div className="wrap split split--top">
          <div>
            <SectionHead id="pl-benefits" eyebrow="Why connected matters" title="Less admin. Fewer gaps. Better decisions." />
            <ul className="caps caps--2">
              {benefits.map(({ icon: Icon, title, text }) => (
                <li key={title} className="is-blue">
                  <Icon />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure className="photo photo--tall">
            <img src="/images/about-showroom.webp" alt="Premium used cars lined up inside a dealership showroom" loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="section section--pale" aria-labelledby="pl-who">
        <div className="wrap">
          <SectionHead
            id="pl-who"
            eyebrow="Who it’s for"
            title="Designed for independent used car dealers."
            lead="DealerSuite is built for the way independent dealerships actually work — small teams, varied stock and owners who wear several hats."
          />
          <div className="aud">
            <article>
              <Car />
              <h3>Independent forecourts</h3>
              <p>Dealers moving away from spreadsheets and paper who want their stock, enquiries and paperwork organised in one place.</p>
            </article>
            <article>
              <Users />
              <h3>Growing dealerships</h3>
              <p>Teams handling more enquiries and sales who need shared information, clear follow-ups and a view of profitability.</p>
            </article>
            <article>
              <Building />
              <h3>Dealers with more than one site</h3>
              <p>Businesses with several locations can talk to us about how DealerSuite could be configured around their structure.</p>
            </article>
          </div>
        </div>
      </section>

      <CtaBanner title="See the platform working for your dealership." />
    </>
  )
}
