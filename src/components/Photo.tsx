interface PhotoProps {
  src: string
  alt: string
  className?: string
  label?: string
  rounded?: boolean
}

export default function Photo({
  src,
  alt,
  className = '',
  label,
  rounded = true,
}: PhotoProps) {
  return (
    <div
      className={`relative overflow-hidden shadow-lg shadow-brand-charcoal/10 ${rounded ? 'rounded-[2rem]' : ''} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
      {label ? (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-4 py-1 text-xs font-bold uppercase tracking-wide text-brand-charcoal shadow-sm backdrop-blur-sm">
          {label}
        </span>
      ) : null}
    </div>
  )
}
