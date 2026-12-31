/**
 * DEMONSTRATION INTERFACES
 * Illustrative DealerSuite screens rendered in HTML/CSS with sample data.
 * They show the intended product experience and are not screenshots of a
 * live system. All names, vehicles, registrations and figures are fictional.
 *
 * Sizing: everything is in `em` on a 68em-wide canvas (see DealerDashboard.css),
 * so the screens scale crisply with their frame.
 */
import { useState, type ReactNode } from 'react'
import { illustrativeNote } from '../../config/site'
import DealerDashboard, { DashSidebar } from '../DealerDashboard'
import type { ScreenKey } from '../../content/features'
import '../DealerDashboard.css'
import './Screens.css'

export function ScreenFrame({
  children,
  title = 'DealerSuite',
  caption = true,
  className = '',
}: {
  children: ReactNode
  title?: string
  caption?: boolean
  className?: string
}) {
  return (
    <figure className={`sframe ${className}`}>
      <div className="sframe__window">
        <div className="sframe__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{title}</span>
        </div>
        <div className="sframe__screen">{children}</div>
      </div>
      {caption && <figcaption className="illus-note">{illustrativeNote}</figcaption>}
    </figure>
  )
}

function App({ active, label, children, interactive = false }: { active: string; label: string; children: ReactNode; interactive?: boolean }) {
  // Interactive screens contain real controls, so they are a labelled group rather than an image.
  return (
    <div className="dd" role={interactive ? 'group' : 'img'} aria-label={label}>
      <DashSidebar active={active} withCra />
      <div className="dd-main scr">{children}</div>
    </div>
  )
}

function Head({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="scr-head">
      <div>
        <div className="scr-title">{title}</div>
        {sub && <div className="scr-sub">{sub}</div>}
      </div>
      <div className="scr-actions">{children}</div>
    </div>
  )
}

const Tag = ({ tone, children }: { tone: 'green' | 'blue' | 'amber' | 'red' | 'grey' | 'violet'; children: ReactNode }) => (
  <span className={`scr-tag scr-tag--${tone}`}>{children}</span>
)

/* ---------------- Stock: vehicle record ---------------- */
export function StockScreen() {
  const costs = [
    ['Purchase price', '£14,250'],
    ['Service', '£320'],
    ['Tyres (x2)', '£260'],
    ['Valet & photos', '£85'],
  ]
  return (
    <App active="Stock" label="Illustrative DealerSuite vehicle record for a BMW 3 Series, showing photographs, specification, costs, retail price and margin">
      <Head title="BMW 3 Series 320i M Sport" sub="Stock no. 1048 · Added 12 days ago">
        <Tag tone="green">On sale</Tag>
        <span className="scr-btn">Edit vehicle</span>
      </Head>
      <div className="scr-grid scr-grid--vehicle">
        <div className="scr-card scr-photos">
          <img src="/images/car-bmw-m5.webp" alt="" />
          <div className="scr-thumbs">
            <img src="/images/thumb-bmw.webp" alt="" />
            <img src="/images/car-bmw-m5.webp" alt="" />
            <img src="/images/thumb-bmw.webp" alt="" />
            <span>+18</span>
          </div>
        </div>
        <div className="scr-card">
          <div className="scr-card__title">Specification</div>
          <dl className="scr-spec">
            {[
              ['Year', '2019'],
              ['Mileage', '38,420'],
              ['Fuel', 'Petrol'],
              ['Gearbox', 'Automatic'],
              ['Colour', 'Mineral White'],
              ['Owners', '2'],
              ['Body', 'Saloon'],
              ['MOT', 'Mar 2026'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="scr-card">
          <div className="scr-card__title">Costs & pricing</div>
          <ul className="scr-costs">
            {costs.map(([k, v]) => (
              <li key={k}>
                <span>{k}</span>
                <b>{v}</b>
              </li>
            ))}
            <li className="is-total">
              <span>Total cost</span>
              <b>£14,915</b>
            </li>
          </ul>
          <div className="scr-price">
            <div>
              <small>Retail price</small>
              <b>£18,995</b>
            </div>
            <div>
              <small>Margin</small>
              <b className="is-pos">£4,080</b>
            </div>
          </div>
        </div>
        <div className="scr-card scr-timeline">
          <div className="scr-card__title">Vehicle history</div>
          <ol>
            <li>
              <b>Purchased</b> Trade auction · 2 Jun
            </li>
            <li>
              <b>Preparation</b> Service and tyres · 4 Jun
            </li>
            <li>
              <b>Photographed</b> 22 images · 6 Jun
            </li>
            <li className="is-now">
              <b>On sale</b> Website and adverts · 7 Jun
            </li>
          </ol>
        </div>
      </div>
    </App>
  )
}

/* ---------------- StockSync: advertising destinations ---------------- */
export function StockSyncScreen() {
  type S = 'live' | 'pending' | 'error' | 'off'
  const rows: { car: string; img: string; cells: S[] }[] = [
    { car: 'BMW 3 Series', img: '/images/thumb-bmw.webp', cells: ['live', 'live', 'live', 'off'] },
    { car: 'Audi Q5', img: '/images/thumb-audi.webp', cells: ['live', 'live', 'pending', 'off'] },
    { car: 'Volkswagen Golf', img: '/images/thumb-vw.webp', cells: ['live', 'error', 'live', 'live'] },
    { car: 'Audi A7 Sportback', img: '/images/car-audi-a7.webp', cells: ['live', 'live', 'live', 'off'] },
    { car: 'Mercedes-AMG GT', img: '/images/car-mercedes.webp', cells: ['pending', 'off', 'off', 'off'] },
  ]
  const label: Record<S, [string, 'green' | 'amber' | 'red' | 'grey']> = {
    live: ['Live', 'green'],
    pending: ['Pending', 'amber'],
    error: ['Error', 'red'],
    off: ['Off', 'grey'],
  }
  return (
    <App active="Stock" label="Illustrative StockSync screen listing vehicles against advertising destinations with live, pending, error and off statuses">
      <Head title="StockSync" sub="Advertising destinations">
        <span className="scr-btn scr-btn--ghost">Destinations</span>
        <span className="scr-btn">Publish changes</span>
      </Head>
      <div className="scr-alert">
        <b>1 listing needs attention</b> Volkswagen Golf · Destination B rejected the listing: fewer than 10 photographs.
      </div>
      <div className="scr-card scr-table">
        <div className="scr-tr scr-tr--head scr-tr--sync">
          <span>Vehicle</span>
          <span>Dealer website</span>
          <span>Destination A</span>
          <span>Destination B</span>
          <span>Destination C</span>
        </div>
        {rows.map((r) => (
          <div key={r.car} className="scr-tr scr-tr--sync">
            <span className="scr-car">
              <img src={r.img} alt="" />
              {r.car}
            </span>
            {r.cells.map((c, i) => (
              <span key={i}>
                <Tag tone={label[c][1]}>{label[c][0]}</Tag>
              </span>
            ))}
          </div>
        ))}
      </div>
    </App>
  )
}

/* ---------------- CRM: enquiries ---------------- */
export function CrmScreen() {
  const list = [
    { n: 'Sarah Mitchell', v: 'BMW 3 Series', s: 'Website', t: '10 min', tag: ['New', 'blue'] },
    { n: 'Daniel Hughes', v: 'Audi Q5', s: 'Phone', t: '1 hr', tag: ['Contacted', 'violet'] },
    { n: 'Priya Shah', v: 'Volkswagen Golf', s: 'Website', t: '3 hr', tag: ['Test drive', 'amber'] },
    { n: 'Tom Barker', v: 'Audi A7', s: 'Walk-in', t: 'Yesterday', tag: ['Negotiating', 'green'] },
    { n: 'Emma Walsh', v: 'Mercedes-AMG GT', s: 'Email', t: 'Yesterday', tag: ['Follow up', 'red'] },
  ] as const
  return (
    <App active="Enquiries" label="Illustrative CRM screen with a list of customer enquiries and the selected customer's record and timeline">
      <Head title="Enquiries" sub="12 open · 3 need follow-up">
        <span className="scr-btn">New enquiry</span>
      </Head>
      <div className="scr-grid scr-grid--crm">
        <div className="scr-card scr-list">
          {list.map((e, i) => (
            <div key={e.n} className={`scr-li${i === 0 ? ' is-active' : ''}`}>
              <span className="scr-av">{e.n.split(' ').map((x) => x[0]).join('')}</span>
              <span className="scr-li__main">
                <b>{e.n}</b>
                <small>
                  {e.v} · {e.s}
                </small>
              </span>
              <span className="scr-li__side">
                <Tag tone={e.tag[1]}>{e.tag[0]}</Tag>
                <small>{e.t}</small>
              </span>
            </div>
          ))}
        </div>
        <div className="scr-card scr-detail">
          <div className="scr-detail__top">
            <span className="scr-av scr-av--lg">SM</span>
            <div>
              <b>Sarah Mitchell</b>
              <small>Interested in BMW 3 Series 320i M Sport</small>
            </div>
            <Tag tone="blue">New</Tag>
          </div>
          <div className="scr-detail__msg">
            “Hi, is the BMW still available? I’d like to arrange a test drive this weekend and talk about part-exchanging my Golf.”
          </div>
          <div className="scr-card__title">Next steps</div>
          <ul className="scr-tasks">
            <li className="is-done">Reply to enquiry</li>
            <li>Book test drive — Sat 10:30</li>
            <li>Value part-exchange</li>
          </ul>
          <div className="scr-card__title">Timeline</div>
          <ol className="scr-tl">
            <li>
              <b>Website enquiry received</b> 10 min ago
            </li>
            <li>
              <b>Assigned to James</b> 8 min ago
            </li>
          </ol>
        </div>
      </div>
    </App>
  )
}

/* ---------------- Sales pipeline ---------------- */
export function SalesScreen() {
  const cols = [
    { h: 'Enquiry', c: [['Sarah Mitchell', 'BMW 3 Series', '£18,995'], ['Leon Carter', 'Ford Focus', '£9,450']] },
    { h: 'Appointment', c: [['Daniel Hughes', 'Audi Q5', '£26,450'], ['Kate Ellis', 'Mini Cooper', '£11,200']] },
    { h: 'Test drive', c: [['Priya Shah', 'Volkswagen Golf', '£17,995']] },
    { h: 'Deal agreed', c: [['Tom Barker', 'Audi A7', '£32,750'], ['Mark Lowe', 'Tesla Model 3', '£24,990']] },
    { h: 'Sold', c: [['Amy Turner', 'BMW M4', '£41,500']] },
  ]
  return (
    <App active="Sales" label="Illustrative sales pipeline with deals grouped by stage from enquiry to sold">
      <Head title="Sales pipeline" sub="8 live deals · £183,330 pipeline value">
        <span className="scr-btn scr-btn--ghost">This month</span>
        <span className="scr-btn">New deal</span>
      </Head>
      <div className="scr-kanban">
        {cols.map((col, i) => (
          <div key={col.h} className="scr-col">
            <div className="scr-col__head">
              <span>{col.h}</span>
              <small>{col.c.length}</small>
            </div>
            {col.c.map(([n, v, p]) => (
              <div key={n} className={`scr-deal${i === 4 ? ' is-won' : ''}`}>
                <b>{n}</b>
                <small>{v}</small>
                <span>{p}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </App>
  )
}

/* ---------------- Finance calculator ---------------- */
function monthly(price: number, deposit: number, months: number, apr: number) {
  const principal = Math.max(price - deposit, 0)
  const r = Math.pow(1 + apr / 100, 1 / 12) - 1
  return r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months))
}
const gbp = (n: number, dp = 0) => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp })

export function FinanceScreen({ interactive = false }: { interactive?: boolean }) {
  const price = 18995
  const apr = 9.9
  const [deposit, setDeposit] = useState(2000)
  const [term, setTerm] = useState(48)
  const pay = monthly(price, deposit, term, apr)
  const credit = price - deposit
  const total = pay * term + deposit
  return (
    <App active="Finance" interactive={interactive} label="Illustrative finance calculation for a vehicle priced at £18,995, showing deposit, term, example APR and an illustrative monthly payment">
      <Head title="Finance illustration" sub="BMW 3 Series 320i M Sport · £18,995">
        <Tag tone="amber">Illustration only</Tag>
      </Head>
      <div className="scr-grid scr-grid--fin">
        <div className="scr-card scr-fin-inputs">
          <label className="scr-range">
            <span>
              Deposit <b>{gbp(deposit)}</b>
            </span>
            {interactive ? (
              <input type="range" min={0} max={8000} step={250} value={deposit} onChange={(e) => setDeposit(+e.target.value)} aria-label="Deposit" />
            ) : (
              <i style={{ ['--p' as string]: `${(deposit / 8000) * 100}%` }} />
            )}
          </label>
          <label className="scr-range">
            <span>
              Term <b>{term} months</b>
            </span>
            {interactive ? (
              <input type="range" min={24} max={60} step={12} value={term} onChange={(e) => setTerm(+e.target.value)} aria-label="Term in months" />
            ) : (
              <i style={{ ['--p' as string]: `${((term - 24) / 36) * 100}%` }} />
            )}
          </label>
          <div className="scr-fin-apr">
            Example rate <b>{apr}% APR</b>
          </div>
        </div>
        <div className="scr-card scr-fin-out">
          <small>Illustrative monthly payment</small>
          <b>{gbp(pay, 2)}</b>
          <dl>
            <div>
              <dt>Amount of credit</dt>
              <dd>{gbp(credit)}</dd>
            </div>
            <div>
              <dt>Total amount payable</dt>
              <dd>{gbp(total, 2)}</dd>
            </div>
            <div>
              <dt>Payments</dt>
              <dd>{term} monthly</dd>
            </div>
          </dl>
          <p>
            Example figures only. Not a quote or offer of finance. Finance is subject to status and provided by authorised
            lenders, not DealerSuite.
          </p>
        </div>
      </div>
    </App>
  )
}

/* ---------------- CRA Shield ---------------- */
export function CraScreen() {
  return (
    <App active="CRA Shield" label="Illustrative CRA Shield case showing a fault reported 47 days after sale, the customer's likely rights, the dealer's likely position and suggested next steps">
      <Head title="CRA Shield" sub="Case CRA-0112 · Fault reported">
        <Tag tone="amber">General guidance</Tag>
        <span className="scr-btn">Update case</span>
      </Head>
      <div className="scr-card scr-cra-case">
        <div>
          <small>Vehicle</small>
          <b>Audi Q5 2.0 TDI quattro</b>
        </div>
        <div>
          <small>Customer</small>
          <b>Daniel Hughes</b>
        </div>
        <div>
          <small>Sold</small>
          <b>47 days ago</b>
        </div>
        <div>
          <small>Reported fault</small>
          <b>Gearbox warning light</b>
        </div>
      </div>
      <div className="scr-cra-timeline" aria-hidden="true">
        <span className="is-past">0–30 days</span>
        <span className="is-now">30 days – 6 months</span>
        <span>After 6 months</span>
        <i style={{ ['--p' as string]: '36%' }} />
      </div>
      <div className="scr-grid scr-grid--cra">
        <div className="scr-card">
          <div className="scr-card__title">Customer’s likely position</div>
          <ul className="scr-cra-list">
            <li>Entitled to a repair or replacement first</li>
            <li>Fault presumed present at delivery</li>
            <li>Final right to reject if one repair fails</li>
          </ul>
        </div>
        <div className="scr-card">
          <div className="scr-card__title">Your likely position</div>
          <ul className="scr-cra-list scr-cra-list--you">
            <li>One opportunity to repair or replace</li>
            <li>Inspect the vehicle and record findings</li>
            <li>Deduction for use only on a final rejection</li>
          </ul>
        </div>
        <div className="scr-card scr-cra-next">
          <div className="scr-card__title">Suggested next steps</div>
          <span className="is-done">Fault logged · 2 days ago</span>
          <span>Book diagnostic inspection</span>
          <span>Confirm remedy with customer in writing</span>
        </div>
      </div>
    </App>
  )
}

/* ---------------- Warranty Manager ---------------- */
export function WarrantyScreen() {
  const rows = [
    ['DS-W-24017', 'Sarah Mitchell', 'BMW 3 Series', 'Gold · 12 months', '14 Jun 2026', ['Active', 'green']],
    ['DS-W-24016', 'Tom Barker', 'Audi A7', 'Silver · 6 months', '02 Jan 2026', ['Expiring', 'amber']],
    ['DS-W-24015', 'Amy Turner', 'BMW M4', 'Gold · 12 months', '28 May 2026', ['Claim open', 'violet']],
    ['DS-W-24014', 'Mark Lowe', 'Tesla Model 3', 'Third-party', '11 Apr 2026', ['Active', 'green']],
    ['DS-W-24013', 'Kate Ellis', 'Mini Cooper', 'Bronze · 3 months', '19 Oct 2025', ['Expired', 'grey']],
  ] as const
  return (
    <App active="Warranties" label="Illustrative Warranty Manager dashboard showing active warranties, expiring cover, open claims and a list of issued warranties">
      <Head title="Warranty Manager" sub="Warranties issued by your dealership">
        <span className="scr-btn scr-btn--ghost">Packages</span>
        <span className="scr-btn">Issue warranty</span>
      </Head>
      <div className="scr-kpis">
        <div>
          <b>38</b>
          <small>Active warranties</small>
        </div>
        <div>
          <b>5</b>
          <small>Expiring in 30 days</small>
        </div>
        <div>
          <b>2</b>
          <small>Open claims</small>
        </div>
        <div>
          <b>4</b>
          <small>Packages configured</small>
        </div>
      </div>
      <div className="scr-card scr-table">
        <div className="scr-tr scr-tr--head scr-tr--war">
          <span>Reference</span>
          <span>Customer</span>
          <span>Vehicle</span>
          <span>Package</span>
          <span>Expires</span>
          <span>Status</span>
        </div>
        {rows.map((r) => (
          <div key={r[0]} className="scr-tr scr-tr--war">
            <span className="scr-mono">{r[0]}</span>
            <span>{r[1]}</span>
            <span>{r[2]}</span>
            <span>{r[3]}</span>
            <span>{r[4]}</span>
            <span>
              <Tag tone={r[5][1]}>{r[5][0]}</Tag>
            </span>
          </div>
        ))}
      </div>
    </App>
  )
}

/* ---------------- Reports ---------------- */
export function ReportsScreen() {
  const months = [
    ['Jan', 9],
    ['Feb', 11],
    ['Mar', 15],
    ['Apr', 12],
    ['May', 16],
    ['Jun', 14],
    ['Jul', 18],
    ['Aug', 17],
  ] as const
  const ageing = [
    ['0–30 days', 22],
    ['31–60 days', 15],
    ['61–90 days', 7],
    ['90+ days', 4],
  ] as const
  return (
    <App active="Reports" label="Illustrative reporting screen with sales by month, stock ageing and gross profit figures">
      <Head title="Reports" sub="Sample data · Jan – Aug">
        <span className="scr-btn scr-btn--ghost">Export</span>
      </Head>
      <div className="scr-kpis">
        <div>
          <b>112</b>
          <small>Vehicles sold</small>
        </div>
        <div>
          <b>£214,600</b>
          <small>Gross profit</small>
        </div>
        <div>
          <b>£1,916</b>
          <small>Avg. profit / vehicle</small>
        </div>
        <div>
          <b>34 days</b>
          <small>Avg. days in stock</small>
        </div>
      </div>
      <div className="scr-grid scr-grid--rep">
        <div className="scr-card">
          <div className="scr-card__title">Vehicles sold by month</div>
          <div className="scr-bars">
            {months.map(([m, v]) => (
              <div key={m}>
                <i style={{ height: `${(v / 18) * 100}%` }} />
                <small>{m}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="scr-card">
          <div className="scr-card__title">Stock ageing</div>
          <div className="scr-hbars">
            {ageing.map(([k, v], i) => (
              <div key={k}>
                <small>{k}</small>
                <span>
                  <i className={`t${i}`} style={{ width: `${(v / 22) * 100}%` }} />
                </span>
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </App>
  )
}

const screenMap: Record<ScreenKey, () => ReactNode> = {
  dashboard: () => <DealerDashboard />,
  stock: () => <StockScreen />,
  stocksync: () => <StockSyncScreen />,
  crm: () => <CrmScreen />,
  sales: () => <SalesScreen />,
  finance: () => <FinanceScreen />,
  warranty: () => <WarrantyScreen />,
  reports: () => <ReportsScreen />,
  cra: () => <CraScreen />,
}

/** Renders the illustrative screen for a given module key. */
export function AppScreen({ screen }: { screen: ScreenKey }) {
  return screenMap[screen]()
}
