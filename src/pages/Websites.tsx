import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import CtaBanner from '../components/ui/CtaBanner'
import FaqList from '../components/ui/FaqList'
import SiteGallery from '../components/sites/SiteGallery'
import { SiteShowcase } from '../components/sites/DealerSites'
import { websiteFeatures } from '../content/home'
import { Link } from '../router/router'
import { websiteFaqs } from '../content/faqs'
import { ArrowRight, Check, Minus, Car, Message, Pound, Layers } from '../components/Icons'
import './pages.css'
import './Websites.css'

const compare = {
  template: [
    'The same layout as many other dealers',
    'Your logo and colours dropped into fixed slots',
    'Limited control over how stock is presented',
    'Little room to tell your dealership’s story',
  ],
  bespoke: [
    'A design created around your brand and customers',
    'Layouts chosen for the vehicles you specialise in',
    'Stock presented the way you want buyers to see it',
    'Space for your premises, people and reputation',
  ],
}

const process = [
  { title: 'Discovery', text: 'We learn about your dealership, your customers, the stock you sell and the websites you admire.' },
  { title: 'Design', text: 'We create a design around your brand and share it with you for feedback before anything is built.' },
  { title: 'Build and connect', text: 'The site is built and connected to your DealerSuite stock, enquiries and finance information.' },
  { title: 'Review', text: 'You review the site across desktop and mobile, and we refine content and details with you.' },
  { title: 'Launch', text: 'We help connect your domain and launch, then the site keeps itself up to date from DealerSuite.' },
]

const connected = [
  { icon: Car, title: 'Stock from your records', text: 'Vehicles you mark as on sale in DealerSuite are designed to appear on your website with their photos, specification and price.' },
  { icon: Layers, title: 'Changes made once', text: 'Updating a price or marking a vehicle as sold in the DMS is designed to update the website too, with no separate website admin.' },
  { icon: Message, title: 'Enquiries flow into the CRM', text: 'Website enquiries are designed to arrive in DealerSuite linked to the vehicle, ready to be followed up.' },
  { icon: Pound, title: 'Finance where configured', text: 'Show the finance information and supported calculators you choose to use on vehicle pages.' },
]

export default function Websites() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Websites' }]}
        eyebrow="Bespoke dealer websites"
        title={
          <>
            Your dealership deserves <em>its own website.</em>
          </>
        }
        lead="Professionally designed dealership websites, connected to the stock and information you manage in DealerSuite."
        actions={
          <>
            <Link to="/book-a-demo" className="btn btn--primary">
              Book a Demo <ArrowRight />
            </Link>
            <Link to="#examples" className="btn btn--outline">
              View Examples
            </Link>
          </>
        }
        visual={<SiteShowcase site="traditional" />}
      />

      <section className="section" aria-labelledby="ws-why">
        <div className="wrap">
          <div className="split split--top">
            <SectionHead
              id="ws-why"
              eyebrow="Bespoke, not off the shelf"
              title="Designed for your dealership, not for everyone’s."
              lead="A dealership website is often the first impression a buyer has of your business. We design each DealerSuite website from the ground up around your brand, while the platform underneath keeps your stock, enquiries and finance information connected."
            />
            <div className="ws-compare">
              <div className="ws-compare__col">
                <h3>Generic template</h3>
                <ul>
                  {compare.template.map((t) => (
                    <li key={t}>
                      <Minus /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="ws-compare__col ws-compare__col--us">
                <h3>Bespoke DealerSuite website</h3>
                <ul>
                  {compare.bespoke.map((t) => (
                    <li key={t}>
                      <Check /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--pale" id="examples" aria-labelledby="ws-examples">
        <div className="wrap">
          <SectionHead
            id="ws-examples"
            eyebrow="Example designs"
            title="Three dealerships. Three different websites."
            lead="These example designs for fictional dealerships show the range of what a bespoke website can look like — each with its own layout, typography and personality, not a recoloured template."
          />
          <div className="ws-gal">
            <SiteGallery />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ws-features">
        <div className="wrap">
          <SectionHead
            id="ws-features"
            eyebrow="What’s included"
            title="Everything a modern dealer website needs."
            lead="Every DealerSuite website is built on the same connected foundation. Exactly what is included depends on your package and requirements."
          />
          <ul className="caps caps--4">
            {websiteFeatures.map(({ icon: Icon, title, text }) => (
              <li key={title} className="is-blue">
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className="ws-seo">
            We build websites with search engines in mind — clean page structure, descriptive URLs, fast-loading pages and room for the content search
            engines value. Search rankings depend on many factors outside our control, so we do not promise specific positions or results.
          </p>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="ws-dms">
        <div className="wrap split split--wide-right">
          <div>
            <SectionHead
              id="ws-dms"
              tone="light"
              eyebrow="Connected to your DMS"
              title="Your website and your DMS, working as one."
              lead="Because your website is part of DealerSuite, it works from the same vehicle records your team uses every day."
            />
            <ul className="caps caps--2 ws-dms__caps">
              {connected.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <SiteShowcase site="performance" />
        </div>
      </section>

      <section className="section section--pale" id="process" aria-labelledby="ws-process">
        <div className="wrap">
          <SectionHead
            id="ws-process"
            eyebrow="Design and launch process"
            title="From first conversation to launch."
            lead="Every project is different, so timescales are agreed with you at the start based on the scope of your website."
          />
          <ol className="rail rail--light" style={{ ['--n' as string]: process.length }}>
            {process.map((p) => (
              <li key={p.title}>
                <b>{p.title}</b>
                <span>{p.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="ws-faq">
        <div className="wrap split split--top faq-wrap">
          <SectionHead
            id="ws-faq"
            eyebrow="Website FAQs"
            title="Questions about bespoke websites."
            lead="If you have a question about your own website that is not answered here, we’re happy to talk it through."
          />
          <FaqList items={websiteFaqs} />
        </div>
      </section>

      <CtaBanner
        title="Let’s design a website around your dealership."
        text="Book a demo to see the platform and talk through what you want from your website."
        secondary={{ label: 'Discuss your website', to: '/contact?enquiry=website' }}
      />
    </>
  )
}
