import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { business } from '../data/business'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/quote', label: 'Get a Quote' },
]

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 3h3l1.5 4L6.5 8.5a10 10 0 0 0 5 5l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A14.5 14.5 0 0 1 2.5 4.6 1.5 1.5 0 0 1 4 3z" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      {open ? (
        <path d="M5 5l14 14M19 5L5 19" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-brand-offwhite/95 backdrop-blur-sm">
      <div className="hidden bg-gradient-to-r from-brand-green via-brand-sky to-brand-green text-brand-offwhite md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-1.5 text-xs font-medium">
          <span className="tracking-wide">
            🌿 Licensed &amp; Insured · Serving Coastline County since {business.founded}
          </span>
          <a href={`mailto:${business.email}`} className="tracking-wide hover:underline">
            {business.email}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 -rotate-6 items-center justify-center rounded-2xl bg-brand-green text-brand-offwhite shadow-md shadow-brand-green/30">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4c4 2 6.5 5 6.5 9a6.5 6.5 0 0 1-13 0c0-1.5.5-3 1.5-4.5" />
              <path d="M12 8v11" />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-brand-charcoal">
              Coastline
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-coral">
              Landscaping
            </span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'bg-brand-green/10 text-brand-green-dark'
                    : 'text-brand-charcoal/70 hover:bg-brand-sun/20 hover:text-brand-charcoal'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 text-base font-semibold text-brand-charcoal hover:text-brand-green"
          >
            <PhoneIcon />
            {business.phone}
          </a>
          <NavLink
            to="/quote"
            className="rounded-full bg-brand-coral px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-coral/30 transition-transform hover:-translate-y-0.5 hover:bg-brand-coral-dark"
          >
            Get a Quote
          </NavLink>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <a href={business.phoneHref} className="flex items-center gap-1.5 text-sm font-semibold text-brand-charcoal">
            <PhoneIcon />
            <span className="sr-only">Call {business.phone}</span>
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            className="rounded-full bg-brand-green/10 p-2 text-brand-green-dark"
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open && (
        <div className="rounded-b-3xl border-t border-brand-charcoal/10 bg-brand-offwhite px-6 py-4 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-base font-semibold ${isActive ? 'bg-brand-green/10 text-brand-green-dark' : 'text-brand-charcoal/80'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={business.phoneHref}
              className="mt-2 flex items-center gap-2 px-3 text-base font-semibold text-brand-charcoal"
            >
              <PhoneIcon />
              {business.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
