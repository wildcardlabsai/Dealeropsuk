import { BarChart, Car, Layers, Shield } from './Icons'
import './FeatureStrip.css'

const features = [
  { icon: Car, title: 'Stock Management', text: 'Add, price and advertise vehicles across multiple channels.' },
  { icon: BarChart, title: 'Sales & CRM', text: 'Manage enquiries, customers, deals and complete sales.' },
  { icon: Layers, title: 'Finance Integration', text: 'Built-in calculators and direct links to your finance partners.' },
  { icon: Shield, title: 'Warranty Manager', text: 'Create and issue warranty certificates, with claims tracking.' },
]

export default function FeatureStrip() {
  return (
    <section className="fstrip" id="features" aria-label="Key features">
      <ul className="fstrip__grid">
        {features.map(({ icon: Icon, title, text }) => (
          <li key={title} className="fstrip__item">
            <Icon className="fstrip__icon" />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
