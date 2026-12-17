import { ArrowRight, BarChart, Car, Pound, Users } from './Icons'
import { Link } from '../router/router'
import './DMSOverview.css'

const panels = [
  { icon: Car, title: 'Stock Management', text: 'Full control of your vehicles, costs, pricing and advertising.', to: '/features/stock-management' },
  { icon: Pound, title: 'Finance Integration', text: 'Finance calculators and links to supported finance partners.', to: '/features/finance' },
  { icon: Users, title: 'CRM & Sales', text: 'Manage enquiries, test drives and complete sales.', to: '/features/crm-sales' },
  { icon: BarChart, title: 'Reporting & Insights', text: 'Track performance, profit and stock turnover.', to: '/features/reporting' },
]

export default function DMSOverview() {
  return (
    <section className="dms" aria-labelledby="dms-title">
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
          <Link to="/platform" className="arrow-link">
            Explore the Platform <ArrowRight />
          </Link>
        </div>
        <ul className="dms__grid">
          {panels.map(({ icon: Icon, title, text, to }) => (
            <li key={title}>
              <Link to={to} className="dms__panel">
                <span className="dms__icon">
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
