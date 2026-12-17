import type { ReactNode } from 'react'
import './LaptopMockup.css'

type Props = {
  children: ReactNode
  /** `angled` is the perspective hero laptop; `front` is a straight-on view. */
  variant?: 'angled' | 'front'
  className?: string
}

/** Realistic CSS-only laptop frame. The screen content is real HTML. */
export default function LaptopMockup({ children, variant = 'front', className = '' }: Props) {
  return (
    <div className={`laptop laptop--${variant} ${className}`}>
      <div className="laptop__body">
        <div className="laptop__lid">
          <div className="laptop__screen">
            {children}
            <span className="laptop__glare" aria-hidden="true" />
          </div>
        </div>
        <div className="laptop__base" aria-hidden="true">
          <span className="laptop__notch" />
        </div>
      </div>
    </div>
  )
}
