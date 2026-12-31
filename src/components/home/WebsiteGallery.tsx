import SectionHead from '../ui/SectionHead'
import SiteGallery from '../sites/SiteGallery'
import { Link } from '../../router/router'
import { ArrowRight } from '../Icons'
import { websiteFeatures } from '../../content/home'
import './WebsiteGallery.css'

export default function WebsiteGallery() {
  return (
    <section className="section wgal" aria-labelledby="wgal-title">
      <div className="wrap">
        <div className="wgal__top">
          <SectionHead
            id="wgal-title"
            eyebrow="Bespoke websites"
            title="Every dealership is different. Its website should be too."
            lead="We design each DealerSuite website around your own brand, stock and customers — then connect it to the platform, so the vehicles you manage are the vehicles your customers see."
          />
          <ul className="wgal__features">
            {websiteFeatures.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon />
                <div>
                  <b>{title}</b>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <SiteGallery />
        <Link to="/websites" className="arrow-link wgal__more">
          Explore bespoke websites <ArrowRight />
        </Link>
      </div>
    </section>
  )
}
