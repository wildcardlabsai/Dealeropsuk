import { LogoMark } from './Logo'
import './DealerDashboard.css'

/**
 * Illustrative DealerSuite dashboard rendered entirely in HTML/CSS/SVG.
 * Every size inside is in `em`, and the root font-size is derived from the
 * container width, so it scales crisply to whatever screen it sits in.
 */

const ico = {
  dashboard: <path d="M3 3h7v7H3zM14 3h7v4h-7zM14 11h7v10h-7zM3 14h7v7H3z" />,
  stock: <path d="M4 14l1.6-5A2 2 0 0 1 7.5 7.6h9a2 2 0 0 1 1.9 1.4L20 14M3 14h18v4H3zM6 18v2M18 18v2" />,
  enquiries: <path d="M4 5h16v11H8l-4 4z" />,
  customers: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c.8-4 4-6 8-6s7.2 2 8 6" />,
  sales: <path d="M3 12l9-9h8v8l-9 9zM15.5 7.5h.01" />,
  finance: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15 8.5a3 3 0 0 0-5.5 1.6V12c0 1.8-.5 3-1.5 4h7.5M8 12.5h5" />,
  warranties: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />,
  reports: <path d="M5 21V10M12 21V4M19 21v-7" />,
  cra: <path d="M12 3v18M8 21h8M4 7h16M7.5 7l-3 6.5a3 3 0 0 0 6 0zM16.5 7l-3 6.5a3 3 0 0 0 6 0z" />,
  settings: <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 13a7.5 7.5 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L15 3.5h-4l-.4 2.5a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.5 7.5 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4z" />,
}

const sideNav: { label: string; icon: keyof typeof ico }[] = [
  { label: 'Dashboard', icon: 'dashboard' },
  { label: 'Stock', icon: 'stock' },
  { label: 'Enquiries', icon: 'enquiries' },
  { label: 'Customers', icon: 'customers' },
  { label: 'Sales', icon: 'sales' },
  { label: 'Finance', icon: 'finance' },
  { label: 'Warranties', icon: 'warranties' },
  { label: 'Reports', icon: 'reports' },
  { label: 'Settings', icon: 'settings' },
]

const kpis = [
  { value: '48', label: 'Vehicles in stock' },
  { value: '12', label: 'New enquiries' },
  { value: '6', label: 'Sales this month' },
  { value: '£29,450', label: 'Gross profit' },
]

const stock = [
  { name: 'BMW 3 Series', spec: '320i M Sport', price: '£18,995', img: '/images/thumb-bmw.webp' },
  { name: 'Audi Q5', spec: '2.0 TDI Quattro', price: '£26,450', img: '/images/thumb-audi.webp' },
  { name: 'Volkswagen Golf', spec: '1.5 TSI R-Line', price: '£17,995', img: '/images/thumb-vw.webp' },
]

// 30-day sales performance series (illustrative)
const series = [22, 26, 24, 31, 28, 35, 30, 33, 38, 34, 41, 37, 36, 44, 40, 47, 43, 50, 46, 52, 49, 56, 53, 58, 55, 62, 60, 66, 63, 70]

function Chart() {
  const w = 560
  const h = 110
  const max = 80
  const pts = series.map((v, i) => [(i / (series.length - 1)) * w, h - (v / max) * h] as const)
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  const area = `${line} L${w} ${h} L0 ${h} Z`
  return (
    <svg className="dd-chart__svg" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="dd-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#079CEB" stopOpacity="0.35" />
          <stop offset="1" stopColor="#079CEB" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}
      <path d={area} fill="url(#dd-area)" />
      <path d={line} fill="none" stroke="#1BA9F5" strokeWidth="2.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function DashSidebar({ active = 'Dashboard', withCra = false }: { active?: string; withCra?: boolean }) {
  const items = withCra ? [...sideNav.slice(0, 7), { label: 'CRA Shield', icon: 'cra' as const }, ...sideNav.slice(7)] : sideNav
  return (
    <aside className="dd-side" aria-hidden="true">
      <div className="dd-side__logo">
        <LogoMark size={12} className="dd-side__mark" />
        <span>DealerSuite</span>
      </div>
      <ul>
        {items.map((n) => (
          <li key={n.label} className={n.label === active ? 'is-active' : ''}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {ico[n.icon]}
            </svg>
            {n.label}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default function DealerDashboard() {
  return (
    <div className="dd" role="img" aria-label="Illustrative DealerSuite dashboard showing vehicles in stock, new enquiries, sales this month, gross profit, a sales performance chart and a recent stock list">
      <DashSidebar />

      <div className="dd-main" aria-hidden="true">
        <div className="dd-top">
          <span className="dd-top__name">Oakwood Motors</span>
          <span className="dd-top__avatar">OM</span>
        </div>
        <div className="dd-hello">Good morning</div>

        <div className="dd-kpis">
          {kpis.map((k) => (
            <div key={k.label} className="dd-kpi">
              <b>{k.value}</b>
              <span>{k.label}</span>
            </div>
          ))}
        </div>

        <div className="dd-card dd-chart">
          <div className="dd-card__head">
            <span>Sales Performance</span>
            <small>
              Last 30 days <i>▾</i>
            </small>
          </div>
          <div className="dd-chart__body">
            <div className="dd-chart__axis">
              <span>£40k</span>
              <span>£30k</span>
              <span>£20k</span>
              <span>£10k</span>
            </div>
            <Chart />
          </div>
        </div>

        <div className="dd-card dd-stock">
          <div className="dd-card__head">
            <span>Recent Stock</span>
            <small>View all →</small>
          </div>
          {stock.map((s) => (
            <div key={s.name} className="dd-row">
              <img src={s.img} alt="" loading="lazy" decoding="async" />
              <div className="dd-row__name">
                <b>{s.name}</b>
                <span>{s.spec}</span>
              </div>
              <div className="dd-row__price">{s.price}</div>
              <div className="dd-row__status">Live</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
