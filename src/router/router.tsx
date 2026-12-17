import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { navigate } from './nav'

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

export function Link({ to, onClick, target, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || target) return
    if (/^(https?:|mailto:|tel:)/.test(to)) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} target={target} onClick={handle} {...rest} />
}
