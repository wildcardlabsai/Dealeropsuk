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
export const Scale = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3v18M7 21h10M4 7h16M7.5 7l-3.5 7a3.5 3.5 0 0 0 7 0zM16.5 7l-3.5 7a3.5 3.5 0 0 0 7 0z" />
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
export const Broadcast = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="2.2" />
    <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
  </svg>
)
export const Check = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)
export const Minus = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M6 12h12" />
  </svg>
)
export const Plus = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
export const Globe = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
  </svg>
)
export const Search = (p: P) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
)
export const Mobile = (p: P) => (
  <svg {...base(p)}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
    <path d="M10.5 18.5h3" />
  </svg>
)
export const Brush = (p: P) => (
  <svg {...base(p)}>
    <path d="M14.5 4.5l5 5L11 18l-5-5zM6 13l-2.5 6.5L10 17" />
  </svg>
)
export const Message = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 5h16v11H9l-5 4z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </svg>
)
export const Code = (p: P) => (
  <svg {...base(p)}>
    <path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />
  </svg>
)
export const Link2 = (p: P) => (
  <svg {...base(p)}>
    <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" />
  </svg>
)
export const Calendar = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
)
export const Settings = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 13a7.5 7.5 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L15 3.5h-4l-.4 2.5a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.5 7.5 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4z" />
  </svg>
)
export const Rocket = (p: P) => (
  <svg {...base(p)}>
    <path d="M13.5 15.5l-5-5c1.6-4.6 5.3-7.4 11-7.5-.1 5.7-2.9 9.4-7.5 11zM8.5 10.5l-4 .5 2.5-3.5h4M13.5 15.5l-.5 4 3.5-2.5v-4" />
    <path d="M6.5 16.5c-1.5.5-2.5 2-2.5 3.5 1.5 0 3-1 3.5-2.5" />
  </svg>
)
export const Building = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 20.5V6l8-3 8 3v14.5M2.5 20.5h19M9 20.5v-5h6v5M8 9h.01M12 9h.01M16 9h.01M8 12.5h.01M12 12.5h.01M16 12.5h.01" />
  </svg>
)
export const FileText = (p: P) => (
  <svg {...base(p)}>
    <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z" />
    <path d="M14 3v5h5M8.5 12.5h7M8.5 16h7" />
  </svg>
)
export const Info = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.5M12 7.6h.01" />
  </svg>
)
export const Puzzle = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 4.5a2 2 0 0 1 4 0V6h4a1 1 0 0 1 1 1v4h-1.5a2 2 0 0 0 0 4H18v4a1 1 0 0 1-1 1h-4v-1.5a2 2 0 0 0-4 0V20H5a1 1 0 0 1-1-1v-4h1.5a2 2 0 0 0 0-4H4V7a1 1 0 0 1 1-1h4z" />
  </svg>
)
