import { ArrowRight, BarChart, Car, Pound, Users } from './Icons'
import './DMSOverview.css'

const panels = [
  { icon: Car, title: 'Stock Management', text: 'Full control of your vehicles, costs, pricing and advertising.' },
  { icon: Pound, title: 'Finance Integration', text: 'Built-in calculators and links to the lenders you use.' },
  { icon: Users, title: 'CRM & Sales', text: 'Manage enquiries, test drives and complete sales.' },
  { icon: BarChart, title: 'Reporting & Insights', text: 'Track performance, profit and stock turnover.' },
]

export default function DMSOverview() {
  return (
    <section className="dms" id="platform" aria-labelledby="dms-title">
      <div className="dms__inner">
        <div className="dms__copy">
          <p className="eyebrow">The Complete DMS</p>
          <h2 id="dms-title" className="section-title dms__title">
            Powerful tools for <br className="br-desk" />
            every part of your business.
          </h2>
          <p className="dms__text">
            Everything you need to manage stock, customers, sales, finance and warranties in one connected platform.
          </p>
          <a href="#features" className="arrow-link">
            Explore the Platform <ArrowRight />
          </a>
        </div>
        <ul className="dms__grid">
          {panels.map(({ icon: Icon, title, text }) => (
            <li key={title} className="dms__panel">
              <span className="dms__icon">
                <Icon />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
