import { useRef, useState, type KeyboardEvent } from 'react'
import SectionHead from '../ui/SectionHead'
import { AppScreen, ScreenFrame } from '../mockups/Screens'
import { Link } from '../../router/router'
import { ArrowRight } from '../Icons'
import type { ScreenKey } from '../../content/features'
import './PlatformPreview.css'

const tabs: { key: ScreenKey; label: string; text: string; to: string }[] = [
  { key: 'dashboard', label: 'Dashboard', text: 'Stock, enquiries, sales and profit at a glance.', to: '/platform' },
  { key: 'stock', label: 'Vehicle stock', text: 'Specifications, photos, costs and pricing in one record.', to: '/features/stock-management' },
  { key: 'crm', label: 'Customer enquiries', text: 'Every enquiry linked to a customer and a vehicle.', to: '/features/crm-sales' },
  { key: 'sales', label: 'Sales management', text: 'Live deals from first enquiry to completed sale.', to: '/features/crm-sales' },
  { key: 'warranty', label: 'Warranty Manager', text: 'Issue, track and manage dealer warranties.', to: '/features/warranty-manager' },
]

export default function PlatformPreview() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const next = (active + d + tabs.length) % tabs.length
    setActive(next)
    refs.current[next]?.focus()
  }
  const tab = tabs[active]
  return (
    <section className="section section--navy-glow pprev" aria-labelledby="pprev-title">
      <div className="wrap">
        <SectionHead
          id="pprev-title"
          tone="light"
          eyebrow="Platform preview"
          title="One product, designed to work together."
          lead="Every part of DealerOps shares the same records and the same design, so moving from a vehicle to an enquiry to a sale feels like one system — because it is."
        />
        <div className="pprev__body">
          <div className="pprev__tabs" role="tablist" aria-label="DealerOps screens" aria-orientation="vertical" onKeyDown={onKey}>
            {tabs.map((t, i) => (
              <button
                key={t.key}
                ref={(el) => {
                  refs.current[i] = el
                }}
                role="tab"
                id={`pprev-tab-${t.key}`}
                aria-selected={i === active}
                aria-controls="pprev-panel"
                tabIndex={i === active ? 0 : -1}
                className={`pprev__tab${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <b>{t.label}</b>
                <small>{t.text}</small>
              </button>
            ))}
            <Link to={tab.to} className="arrow-link arrow-link--light pprev__more">
              Explore {tab.label.toLowerCase()} <ArrowRight />
            </Link>
          </div>
          <div id="pprev-panel" role="tabpanel" aria-labelledby={`pprev-tab-${tab.key}`} className="pprev__panel">
            <ScreenFrame key={tab.key}><AppScreen screen={tab.key} /></ScreenFrame>
          </div>
        </div>
      </div>
    </section>
  )
}
