import type { ReactNode } from 'react'
import Breadcrumbs, { type Crumb } from './Breadcrumbs'
import './PageHero.css'

type Props = {
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  crumbs: Crumb[]
  actions?: ReactNode
  visual?: ReactNode
  /** `split` puts the visual beside the copy; `stacked` places it below (overlapping the next section). */
  layout?: 'split' | 'stacked' | 'text'
  image?: { src: string; alt: string }
}

/** Dark navy page header shared by all inner pages. */
export default function PageHero({ eyebrow, title, lead, crumbs, actions, visual, layout = 'split', image }: Props) {
  return (
    <section className={`phero phero--${layout}${image ? ' phero--image' : ''}`}>
      {image && <img className="phero__img" src={image.src} alt={image.alt} fetchPriority="high" />}
      <div className="phero__glow" aria-hidden="true" />
      <div className="wrap phero__inner">
        <div className="phero__copy">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h1 className="phero__title">{title}</h1>
          <p className="phero__lead">{lead}</p>
          {actions && <div className="phero__actions">{actions}</div>}
        </div>
        {visual && <div className="phero__visual">{visual}</div>}
      </div>
    </section>
  )
}
