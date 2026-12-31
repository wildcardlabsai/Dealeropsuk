/**
 * DEMONSTRATION WEBSITES
 * Three deliberately different example designs for fictional dealerships,
 * used to show the range of the bespoke website service. Names, prices and
 * vehicles are illustrative.
 */
import type { ReactNode } from 'react'
import './DealerSites.css'

import { siteExamples, type SiteKey } from '../../content/siteExamples'

export function BrowserFrame({ children, url = 'yourdealership.co.uk', className = '' }: { children: ReactNode; url?: string; className?: string }) {
  return (
    <div className={`bframe ${className}`}>
      <div className="bframe__bar" aria-hidden="true">
        <span className="bframe__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="bframe__url">
          <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2">
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          {url}
        </span>
      </div>
      <div className="bframe__screen">{children}</div>
    </div>
  )
}

/* ---------- 1. Premium ---------- */
function PremiumSite() {
  const cars = [
    ['Mercedes-AMG GT', '2019 · 14,200 miles', '£74,950', '/images/car-mercedes.webp'],
    ['Audi A7 Sportback', '2021 · 18,900 miles', '£46,500', '/images/car-audi-a7.webp'],
    ['BMW M4 Competition', '2022 · 9,800 miles', '£61,995', '/images/car-bmw-m4.webp'],
  ]
  return (
    <div className="ds ds-prem" aria-hidden="true">
      <nav className="ds-prem__nav">
        <span>Collection</span>
        <span>Sell your car</span>
        <span>Finance</span>
        <b>Ashford &amp; Lane</b>
        <span>About</span>
        <span>Visit us</span>
        <span>Contact</span>
      </nav>
      <div className="ds-prem__hero">
        <img src="/images/site-premium.webp" alt="" loading="lazy" />
        <div className="ds-prem__copy">
          <small>Prestige &amp; performance</small>
          <h4>
            Exceptional cars,
            <br />
            personally chosen.
          </h4>
          <span className="ds-prem__btn">View the collection</span>
        </div>
      </div>
      <div className="ds-prem__strip">
        {cars.map(([n, d, p, img]) => (
          <div key={n} className="ds-prem__car">
            <img src={img} alt="" loading="lazy" />
            <div>
              <b>{n}</b>
              <small>{d}</small>
              <span>{p}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- 2. Traditional ---------- */
function TraditionalSite() {
  const cars = [
    ['Volkswagen Polo', '2018 · 41,000 mi · Petrol', '£9,495', '/images/car-vw.webp'],
    ['BMW 5 Series', '2019 · 52,300 mi · Auto', '£21,995', '/images/car-bmw-m5.webp'],
    ['Tesla Model 3', '2020 · 33,100 mi · Electric', '£24,990', '/images/car-tesla.webp'],
    ['Audi A6 Avant', '2018 · 61,800 mi · Diesel', '£16,750', '/images/car-audi-rs.webp'],
  ]
  return (
    <div className="ds ds-trad" aria-hidden="true">
      <div className="ds-trad__top">
        <span>Open today 9am – 6pm</span>
        <span>Part-exchange welcome · Finance available</span>
      </div>
      <nav className="ds-trad__nav">
        <b>
          <i aria-hidden="true" />
          Oakwood Motors
        </b>
        <span>Used cars</span>
        <span>Finance</span>
        <span>Sell your car</span>
        <span>Reviews</span>
        <span>Contact</span>
        <em>Call us</em>
      </nav>
      <div className="ds-trad__hero">
        <div className="ds-trad__copy">
          <h4>Quality used cars in Lancashire</h4>
          <p>Every car hand-picked, fully prepared and ready to drive away.</p>
          <div className="ds-trad__search">
            <span>Any make ▾</span>
            <span>Any model ▾</span>
            <span>Max price ▾</span>
            <em>Search 48 cars</em>
          </div>
        </div>
        <img src="/images/oakwood-hero.webp" alt="" loading="lazy" />
      </div>
      <div className="ds-trad__badges">
        <span>✓ Hand-picked stock</span>
        <span>✓ Fully prepared</span>
        <span>✓ Part-exchange welcome</span>
        <span>✓ Warranty options</span>
      </div>
      <div className="ds-trad__grid">
        {cars.map(([n, d, p, img]) => (
          <div key={n} className="ds-trad__car">
            <img src={img} alt="" loading="lazy" />
            <b>{n}</b>
            <small>{d}</small>
            <span>{p}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- 3. Performance ---------- */
function PerformanceSite() {
  const cars = [
    ['Lamborghini Huracán EVO', '£214,950', '/images/site-performance.webp'],
    ['Audi R8 V10', '£96,500', '/images/article-r8.webp'],
    ['Chevrolet Camaro SS', '£38,995', '/images/car-camaro.webp'],
  ]
  return (
    <div className="ds ds-perf" aria-hidden="true">
      <nav className="ds-perf__nav">
        <b>
          APEX<i>/</i>PERFORMANCE
        </b>
        <span>Stock</span>
        <span>Sourcing</span>
        <span>Finance</span>
        <span>About</span>
        <em>Enquire</em>
      </nav>
      <div className="ds-perf__hero">
        <div className="ds-perf__copy">
          <small>Performance &amp; prestige specialists</small>
          <h4>
            Built to
            <br />
            <span>thrill.</span>
          </h4>
          <p>Hand-selected performance cars, prepared to the highest standard.</p>
          <div className="ds-perf__chips">
            <span>Supercars</span>
            <span>Sports</span>
            <span>Prestige</span>
          </div>
        </div>
        <div className="ds-perf__img">
          <img src="/images/site-performance.webp" alt="" loading="lazy" />
        </div>
      </div>
      <div className="ds-perf__list">
        <b className="ds-perf__label">Latest arrivals</b>
        {cars.map(([n, p, img]) => (
          <div key={n} className="ds-perf__car">
            <img src={img} alt="" loading="lazy" />
            <div>
              <b>{n}</b>
              <span>{p}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Mobile versions ---------- */
export function SiteMobile({ site }: { site: SiteKey }) {
  if (site === 'premium')
    return (
      <div className="dsm dsm-prem" aria-hidden="true">
        <div className="dsm__bar">
          <b>Ashford &amp; Lane</b>
          <span>☰</span>
        </div>
        <img src="/images/site-premium.webp" alt="" loading="lazy" />
        <div className="dsm-prem__copy">
          <h4>Exceptional cars, personally chosen.</h4>
          <span>View the collection</span>
        </div>
        <div className="dsm-prem__car">
          <b>Mercedes-AMG GT</b>
          <small>£74,950</small>
        </div>
      </div>
    )
  if (site === 'performance')
    return (
      <div className="dsm dsm-perf" aria-hidden="true">
        <div className="dsm__bar">
          <b>
            APEX<i>/</i>
          </b>
          <span>☰</span>
        </div>
        <div className="dsm-perf__img">
          <img src="/images/site-performance.webp" alt="" loading="lazy" />
        </div>
        <div className="dsm-perf__copy">
          <h4>
            Built to <span>thrill.</span>
          </h4>
          <em>View stock</em>
        </div>
      </div>
    )
  return (
    <div className="dsm dsm-trad" aria-hidden="true">
      <div className="dsm__bar">
        <b>Oakwood Motors</b>
        <span>☰</span>
      </div>
      <div className="dsm-trad__search">
        <span>Search 48 cars</span>
      </div>
      <img src="/images/car-bmw-m5.webp" alt="" loading="lazy" />
      <div className="dsm-trad__card">
        <b>BMW 5 Series</b>
        <small>2019 · 52,300 mi</small>
        <span>£21,995</span>
      </div>
      <div className="dsm-trad__card">
        <b>Tesla Model 3</b>
        <small>2020 · 33,100 mi</small>
        <span>£24,990</span>
      </div>
    </div>
  )
}

const desktop: Record<SiteKey, () => ReactNode> = {
  premium: PremiumSite,
  traditional: TraditionalSite,
  performance: PerformanceSite,
}

export function SiteDesktop({ site }: { site: SiteKey }) {
  const S = desktop[site]
  const ex = siteExamples.find((s) => s.key === site)!
  return (
    <div role="img" aria-label={`Example website design for ${ex.name}, a fictional ${ex.style.toLowerCase()}`}>
      <S />
    </div>
  )
}

/** Browser + phone composition for one example. */
export function SiteShowcase({ site, phone = true }: { site: SiteKey; phone?: boolean }) {
  return (
    <div className={`sshow${phone ? ' sshow--phone' : ''}`}>
      <BrowserFrame>
        <SiteDesktop site={site} />
      </BrowserFrame>
      {phone && (
        <div className="phone sshow__phone">
          <div className="phone__screen">
            <SiteMobile site={site} />
          </div>
        </div>
      )}
    </div>
  )
}
