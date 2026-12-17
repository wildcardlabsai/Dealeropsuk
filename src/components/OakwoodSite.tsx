import './OakwoodSite.css'

/**
 * Fictional example dealership website ("Oakwood Motors") shown inside the
 * device mockups. Rendered in HTML so it stays crisp at any size.
 */
const links = ['Home', 'Stock', 'Finance', 'Sell Your Car', 'About', 'Contact']

export function OakwoodDesktop() {
  return (
    <div className="ow" aria-hidden="true">
      <img className="ow__backdrop" src="/images/oakwood-hero.webp" alt="" loading="lazy" decoding="async" />
      <img className="ow__bg" src="/images/oakwood-hero.webp" alt="" loading="lazy" decoding="async" />
      <div className="ow__shade" />
      <div className="ow__nav">
        <span className="ow__brand">Oakwood Motors</span>
        <ul>
          {links.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
      <div className="ow__hero">
        <h4>
          Quality Used Cars
          <br />
          in Lancashire
        </h4>
        <p>
          Hand-picked vehicles. Competitive finance.
          <br />A dealer you can trust.
        </p>
        <div className="ow__btns">
          <span className="ow__btn ow__btn--solid">View Stock</span>
          <span className="ow__btn">Apply for Finance</span>
        </div>
      </div>
    </div>
  )
}

export function OakwoodMobile() {
  return (
    <div className="owm" aria-hidden="true">
      <div className="owm__status">
        <span>9:41</span>
        <span className="owm__sig">
          <i />
          <i />
          <i />
          <b />
        </span>
      </div>
      <div className="owm__nav">
        <span>
          <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          Oakwood Motors
        </span>
        <svg viewBox="0 0 24 24" width="1.3em" height="1.3em" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </div>
      <img className="owm__img" src="/images/thumb-bmw.webp" alt="" loading="lazy" decoding="async" />
      <div className="owm__card">
        <b>BMW 3 Series</b>
        <span>320i M Sport</span>
        <div className="owm__price">
          £18,995 <i>›</i>
        </div>
      </div>
      <div className="owm__bar" />
    </div>
  )
}
