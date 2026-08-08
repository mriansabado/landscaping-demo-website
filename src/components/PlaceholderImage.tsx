interface PlaceholderImageProps {
  label?: string
  tone?: 'green' | 'stone' | 'sage' | 'rust' | 'charcoal' | 'sky' | 'sun'
  className?: string
  icon?: 'landscape' | 'wall' | 'sprinkler' | 'leaf'
  rounded?: boolean
}

const toneClasses: Record<string, string> = {
  green: 'bg-gradient-to-br from-brand-green to-brand-green-dark text-brand-offwhite',
  stone: 'bg-gradient-to-br from-brand-coral to-brand-coral-dark text-brand-offwhite',
  sage: 'bg-gradient-to-br from-brand-sky to-brand-green text-brand-offwhite',
  rust: 'bg-gradient-to-br from-brand-coral to-brand-pink text-brand-offwhite',
  sky: 'bg-gradient-to-br from-brand-sky to-brand-green-dark text-brand-offwhite',
  sun: 'bg-gradient-to-br from-brand-sun to-brand-coral text-brand-charcoal',
  charcoal: 'bg-gradient-to-br from-brand-charcoal to-brand-green-dark text-brand-offwhite',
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
  rounded = true,
}: PlaceholderImageProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden shadow-lg shadow-brand-charcoal/10 ${rounded ? 'rounded-[2rem]' : ''} ${toneClasses[tone]} ${className}`}
    >
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(currentColor 2px, transparent 2px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
        <Icon icon={icon} />
      </div>
      {label ? (
        <span className="relative mt-3 rounded-full bg-white/15 px-4 py-1 text-center text-xs font-bold uppercase tracking-wide">
          {label}
        </span>
      ) : null}
    </div>
  )
}
