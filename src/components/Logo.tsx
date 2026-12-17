type LogoProps = {
  /** Colour of the wordmark text. The symbol is always electric blue. */
  textColor?: string
  className?: string
  showWordmark?: boolean
}

/** Geometric "D" symbol used on its own (e.g. inside the dashboard sidebar). */
export function LogoMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size * 1.2}
      height={size}
      viewBox="0 0 40 33"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#079CEB"
        d="M9 0h13.5C31.6 0 39 7.4 39 16.5S31.6 33 22.5 33H3.5l5-8.5h14a8 8 0 0 0 0-16H13.3z"
      />
      <path fill="#079CEB" d="M5 12.5h14.5l-4.2 8H0z" />
    </svg>
  )
}

export default function Logo({ textColor = '#fff', className = '', showWordmark = true }: LogoProps) {
  return (
    <span className={`logo ${className}`} style={{ color: textColor }}>
      <LogoMark className="logo__mark" />
      {showWordmark && <span className="logo__word">DealerOps</span>}
    </span>
  )
}
