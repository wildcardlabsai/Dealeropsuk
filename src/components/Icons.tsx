import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  ...p,
})

export const ArrowRight = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)
export const ChevronDown = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M6 9l6 6 6-6" />
  </svg>
)
export const CheckCircle = (p: P) => (
  <svg width={14} height={14} viewBox="0 0 16 16" aria-hidden="true" {...p}>
    <circle cx="8" cy="8" r="8" fill="#079CEB" />
    <path d="M4.6 8.2l2.2 2.2 4.6-4.7" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export const Car = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 13.5l1.6-5.2A2.4 2.4 0 0 1 7.4 6.6h9.2a2.4 2.4 0 0 1 2.3 1.7l1.6 5.2" />
    <rect x="2.5" y="13" width="19" height="5" rx="1.6" />
    <path d="M5 18v2M19 18v2M6.5 15.5h1.5M16 15.5h1.5M6 11h12" />
  </svg>
)
export const BarChart = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="13" width="4" height="8" rx="1" />
    <rect x="10" y="8" width="4" height="13" rx="1" />
    <rect x="17" y="3" width="4" height="18" rx="1" />
  </svg>
)
export const Layers = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3l9 4.5-9 4.5-9-4.5z" />
    <path d="M3 12l9 4.5 9-4.5" />
    <path d="M3 16.5L12 21l9-4.5" />
  </svg>
)
export const Shield = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 2.8l7.5 3v5.6c0 4.6-3.1 8.3-7.5 9.8-4.4-1.5-7.5-5.2-7.5-9.8V5.8z" />
  </svg>
)
export const Users = (p: P) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c.6-3.6 3.2-5.6 6.5-5.6s5.9 2 6.5 5.6" />
    <circle cx="17" cy="9" r="2.7" />
    <path d="M17 14.2c2.6.2 4.2 1.9 4.6 4.8" />
  </svg>
)
export const Pound = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M17 6.5A4.5 4.5 0 0 0 8.5 8.6V12c0 3.5-.8 5.6-2.5 7.5h12M6 12.5h8" />
  </svg>
)
export const Phone = (p: P) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
)
export const Mail = (p: P) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v.3l-10 6.4L2 5.8zM2 8.2l10 6.3 10-6.3v10.3a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5z" />
  </svg>
)
export const Pin = (p: P) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z" />
  </svg>
)
export const LinkedIn = (p: P) => (
  <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" {...p}>
    <rect x="1.5" y="1.5" width="21" height="21" rx="3" fill="currentColor" />
    <path fill="#061522" d="M6 9.5h2.6V18H6zM7.3 5.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM10.3 9.5h2.5v1.2c.4-.7 1.3-1.4 2.6-1.4 2.7 0 3.2 1.7 3.2 4V18h-2.6v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1-1.6 2.1V18h-2.6z" />
  </svg>
)
export const YouTube = (p: P) => (
  <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" {...p}>
    <rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="currentColor" />
    <path fill="#061522" d="M10 8.8v6.4l5.4-3.2z" />
  </svg>
)
export const Facebook = (p: P) => (
  <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" {...p}>
    <path fill="currentColor" d="M13.6 22v-8.4h2.8l.5-3.3h-3.3V8.2c0-.95.3-1.6 1.7-1.6H17V3.7a23 23 0 0 0-2.6-.13c-2.6 0-4.3 1.6-4.3 4.4v2.4H7.2v3.3h2.9V22z" />
  </svg>
)
export const Instagram = (p: P) => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)
export const Quote = (p: P) => (
  <svg viewBox="0 0 32 26" width={32} height={26} aria-hidden="true" {...p}>
    <path fill="currentColor" d="M0 26V15.6C0 7.4 4.3 2.2 12.2 0l1.6 3.4C9.6 5 7.6 7.8 7.4 11.6H13V26zm18.2 0V15.6c0-8.2 4.3-13.4 12.2-15.6L32 3.4c-4.2 1.6-6.2 4.4-6.4 8.2h5.6V26z" />
  </svg>
)
export const Menu = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)
export const Close = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
