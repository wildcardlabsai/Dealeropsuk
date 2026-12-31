import SectionHead from '../ui/SectionHead'
import { Link } from '../../router/router'
import { ArrowRight, Check } from '../Icons'
import './HowItWorks.css'

const steps = [
  {
    n: '01',
    title: 'Add Your Stock',
    text: 'Create a central vehicle record containing specifications, photographs, purchase information, preparation costs and pricing.',
    to: '/features/stock-management',
    visual: (
      <div className="hiw-v hiw-v--vehicle">
        <img src="/images/thumb-bmw.webp" alt="" />
        <b>BMW 3 Series</b>
        <ul>
          <li>
            <Check /> Specification
          </li>
          <li>
            <Check /> 22 photos
          </li>
          <li>
            <Check /> Costs £14,915
          </li>
          <li>
            <Check /> Price £18,995
          </li>
        </ul>
      </div>
    ),
  },
  {
    n: '02',
    title: 'Advertise Everywhere',
    text: 'Publish vehicles to your dealership website and supported advertising channels.',
    to: '/features/stocksync',
    visual: (
      <div className="hiw-v hiw-v--channels">
        <span>
          Your website <em className="ok">Live</em>
        </span>
        <span>
          Destination A <em className="ok">Live</em>
        </span>
        <span>
          Destination B <em className="wait">Pending</em>
        </span>
      </div>
    ),
  },
  {
    n: '03',
    title: 'Manage Your Customers',
    text: 'Bring enquiries, appointments, test drives and sales into one connected workflow.',
    to: '/features/crm-sales',
    visual: (
      <div className="hiw-v hiw-v--enquiry">
        <span className="hiw-av">SM</span>
        <div>
          <b>Sarah Mitchell</b>
          <small>Is the BMW still available?</small>
        </div>
        <em>Test drive · Sat 10:30</em>
      </div>
    ),
  },
  {
    n: '04',
    title: 'Complete the Sale',
    text: 'Manage sales documentation, finance processes and warranty records.',
    to: '/features/warranty-manager',
    visual: (
      <div className="hiw-v hiw-v--sale">
        <span className="hiw-sold">Sold · £18,995</span>
        <span>
          <Check /> Sales documents
        </span>
        <span>
          <Check /> Warranty DS-W-24017
        </span>
      </div>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section className="section hiw" id="how-it-works" aria-labelledby="hiw-title">
      <div className="wrap">
        <div className="hiw__head">
          <SectionHead
            id="hiw-title"
            eyebrow="How DealerSuite works"
            title="One vehicle. One connected journey."
            lead="From acquiring and advertising vehicles to managing enquiries, completing sales and issuing warranties, DealerSuite brings your dealership workflow together."
          />
          <Link to="/platform" className="arrow-link">
            See the full platform <ArrowRight />
          </Link>
        </div>

        <ol className="hiw__steps">
          {steps.map((s) => (
            <li key={s.n} className="hiw__step">
              <div className="hiw__marker" aria-hidden="true">
                <span>{s.n}</span>
              </div>
              <div className="hiw__visual" aria-hidden="true">
                {s.visual}
              </div>
              <h3>
                <span className="sr-only">Step {s.n}: </span>
                {s.title}
              </h3>
              <p>{s.text}</p>
              <Link to={s.to} className="hiw__more">
                Learn more <ArrowRight />
              </Link>
            </li>
          ))}
        </ol>
        <p className="illus-note">Example vehicle and customer shown for illustration</p>
      </div>
    </section>
  )
}
