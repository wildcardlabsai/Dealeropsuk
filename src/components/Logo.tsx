type LogoProps = {
  className?: string
  /** Load eagerly (header) or lazily (footer). */
  eager?: boolean
}

/** "DS" symbol on its own (e.g. inside the dashboard sidebar). Designed for dark backgrounds. */
export function LogoMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <img
      className={className}
      src="/brand/dealersuite-mark.webp"
      width={Math.round(size * 2.41)}
      height={size}
      alt=""
      aria-hidden="true"
      decoding="async"
    />
  )
}

/** Full DealerSuite logo (symbol, divider and wordmark). Designed for dark backgrounds. */
export default function Logo({ className = '', eager = false }: LogoProps) {
  return (
    <span className={`logo ${className}`}>
      <img
        className="logo__img"
        src="/brand/dealersuite-logo.webp"
        width={720}
        height={103}
        alt="DealerSuite"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </span>
  )
}
