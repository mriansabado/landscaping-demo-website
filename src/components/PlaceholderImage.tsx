interface PlaceholderImageProps {
  label?: string
  tone?: 'green' | 'stone' | 'sage' | 'rust' | 'charcoal'
  className?: string
  icon?: 'landscape' | 'wall' | 'sprinkler' | 'leaf'
}

const toneClasses: Record<string, string> = {
  green: 'bg-brand-green text-brand-offwhite',
  stone: 'bg-brand-stone text-brand-charcoal',
  sage: 'bg-brand-sage text-brand-charcoal',
  rust: 'bg-brand-rust text-brand-offwhite',
  charcoal: 'bg-brand-charcoal text-brand-offwhite',
}

function Icon({ icon }: { icon: NonNullable<PlaceholderImageProps['icon']> }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.25,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  switch (icon) {
    case 'wall':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" {...common}>
          <rect x="6" y="10" width="14" height="8" />
          <rect x="20" y="10" width="14" height="8" />
          <rect x="34" y="10" width="8" height="8" />
          <rect x="6" y="18" width="8" height="8" />
          <rect x="14" y="18" width="14" height="8" />
          <rect x="28" y="18" width="14" height="8" />
          <rect x="6" y="26" width="14" height="8" />
          <rect x="20" y="26" width="14" height="8" />
          <rect x="34" y="26" width="8" height="8" />
        </svg>
      )
    case 'sprinkler':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" {...common}>
          <path d="M24 34V16" />
          <path d="M24 16c0-4 3-7 7-7" />
          <path d="M16 24c0-4 3.5-8 8-8s8 4 8 8" />
          <circle cx="24" cy="38" r="3" />
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" {...common}>
          <path d="M12 36C10 24 16 12 34 10c2 16-8 24-18 26z" />
          <path d="M14 34 30 14" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" {...common}>
          <path d="M4 34 15 20l7 8 6-9 12 15" />
          <circle cx="34" cy="12" r="4" />
        </svg>
      )
  }
}

export default function PlaceholderImage({
  label,
  tone = 'stone',
  className = '',
  icon = 'landscape',
}: PlaceholderImageProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden border border-brand-charcoal/10 ${toneClasses[tone]} ${className}`}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 14px)',
        }}
      />
      <Icon icon={icon} />
      {label ? (
        <span className="relative mt-3 px-4 text-center text-xs font-medium uppercase tracking-wide opacity-80">
          {label}
        </span>
      ) : null}
    </div>
  )
}
