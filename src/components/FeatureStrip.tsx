import { BarChart, Car, Layers, Shield } from './Icons'
import { Link } from '../router/router'
import './FeatureStrip.css'

const features = [
  { icon: Car, title: 'Stock Management', text: 'Add, price and prepare vehicles for advertising from one record.', to: '/features/stock-management' },
  { icon: BarChart, title: 'Sales & CRM', text: 'Manage enquiries, customers, deals and complete sales.', to: '/features/crm-sales' },
  { icon: Layers, title: 'Finance Integration', text: 'Finance calculators and links to supported finance partners.', to: '/features/finance' },
  { icon: Shield, title: 'Warranty Manager', text: 'Create and issue warranty certificates, with claims tracking.', to: '/features/warranty-manager' },
]

export default function FeatureStrip() {
  return (
    <section className="fstrip" aria-label="Key features">
      <ul className="fstrip__grid">
        {features.map(({ icon: Icon, title, text, to }) => (
          <li key={title} className="fstrip__item">
            <Icon className="fstrip__icon" />
            <h2 className="fstrip__title">
              <Link to={to}>{title}</Link>
            </h2>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
