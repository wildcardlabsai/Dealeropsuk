import type { Faq } from '../../content/faqs'
import { Plus } from '../Icons'

/** Accessible accordion built on native <details>/<summary>. */
export default function FaqList({ items, tone = 'light' }: { items: Faq[]; tone?: 'light' | 'pale' }) {
  return (
    <div className={`faq faq--${tone}`}>
      {items.map((f) => (
        <details key={f.q} className="faq__item">
          <summary>
            <span>{f.q}</span>
            <Plus className="faq__icon" />
          </summary>
          <div className="faq__answer">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
