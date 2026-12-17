import './WarrantyCertificate.css'

/**
 * DEMONSTRATION: an example branded warranty certificate for a fictional
 * dealership. Wording is illustrative only and is not template legal text.
 */
export default function WarrantyCertificate() {
  return (
    <figure className="wcert-wrap">
      <div className="wcert" role="img" aria-label="Example warranty certificate from the fictional dealership Oakwood Motors for a BMW 3 Series, showing the warranty reference, cover period, mileage limit, covered components and exclusions">
        <div className="wcert__inner">
          <header className="wcert__head">
            <div>
              <b className="wcert__brand">Oakwood Motors</b>
              <small>Quality used cars</small>
            </div>
            <div className="wcert__ref">
              <small>Warranty reference</small>
              <b>DO-W-24017</b>
            </div>
          </header>
          <h3 className="wcert__title">Certificate of Warranty</h3>
          <p className="wcert__pkg">Gold Mechanical &amp; Electrical · 12 months</p>
          <div className="wcert__grid">
            <div>
              <small>Customer</small>
              <b>Sarah Mitchell</b>
            </div>
            <div>
              <small>Vehicle</small>
              <b>BMW 3 Series 320i M Sport</b>
            </div>
            <div>
              <small>Cover starts</small>
              <b>14 June 2025</b>
            </div>
            <div>
              <small>Cover ends</small>
              <b>14 June 2026</b>
            </div>
            <div>
              <small>Mileage limit</small>
              <b>12,000 miles</b>
            </div>
            <div>
              <small>Claim limit</small>
              <b>£1,500 per claim</b>
            </div>
          </div>
          <div className="wcert__cols">
            <div>
              <h4>Covered components</h4>
              <ul>
                <li>Engine internal parts</li>
                <li>Gearbox and transfer box</li>
                <li>Cooling system</li>
                <li>Electrical components</li>
              </ul>
            </div>
            <div>
              <h4>Exclusions</h4>
              <ul>
                <li>Wear and tear items</li>
                <li>Routine servicing</li>
                <li>Accident damage</li>
              </ul>
            </div>
          </div>
          <p className="wcert__legal">
            This warranty is provided in addition to, and does not affect, your statutory rights as a consumer.
          </p>
          <footer className="wcert__foot">
            <span>Issued 14 June 2025</span>
            <span className="wcert__sig">Authorised signature</span>
          </footer>
        </div>
      </div>
      <figcaption className="illus-note">Example certificate for a fictional dealership</figcaption>
    </figure>
  )
}
