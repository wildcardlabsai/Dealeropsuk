import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  id?: string
  as?: 'h2' | 'h3'
}

export default function SectionHead({ eyebrow, title, lead, align = 'left', tone = 'dark', id, as: H = 'h2' }: Props) {
  return (
    <div className={`shead shead--${align} shead--${tone}`}>
      {eyebrow && <p className={`eyebrow${tone === 'light' ? ' eyebrow--light' : ''}`}>{eyebrow}</p>}
      <H id={id} className="shead__title">
        {title}
      </H>
      {lead && <p className="shead__lead">{lead}</p>}
    </div>
  )
}
