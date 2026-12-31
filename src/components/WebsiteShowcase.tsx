import LaptopMockup from './LaptopMockup'
import { OakwoodDesktop, OakwoodMobile } from './OakwoodSite'
import { ArrowRight } from './Icons'
import { Link } from '../router/router'
import './WebsiteShowcase.css'

export default function WebsiteShowcase() {
  return (
    <section className="webs" aria-labelledby="webs-title">
      <div className="webs__inner">
        <div className="webs__copy">
          <p className="eyebrow">Bespoke Dealer Websites</p>
          <h2 id="webs-title" className="section-title webs__title">
            A dealership website designed around your brand.
          </h2>
          <p className="webs__text">
            Stand out online with a custom-designed website that showcases your stock, builds trust and generates more
            enquiries — fully connected to your DealerSuite DMS.
          </p>
          <Link to="/websites#examples" className="arrow-link">
            View Website Examples <ArrowRight />
          </Link>
          <p className="webs__note">Oakwood Motors is a fictional dealership shown for illustration.</p>
        </div>

        <div className="webs__devices">
          <LaptopMockup className="webs__laptop">
            <OakwoodDesktop />
          </LaptopMockup>
          <div className="phone webs__phone">
            <div className="phone__screen">
              <OakwoodMobile />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
