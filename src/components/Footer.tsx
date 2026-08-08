import { NavLink } from 'react-router-dom'
import { business } from '../data/business'
import { services } from '../data/services'

export default function Footer() {
  return (
    <footer className="border-t border-brand-charcoal/15 bg-brand-charcoal text-brand-offwhite">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center border border-brand-offwhite/40 bg-brand-green">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4c4 2 6.5 5 6.5 9a6.5 6.5 0 0 1-13 0c0-1.5.5-3 1.5-4.5" />
                <path d="M12 8v11" />
              </svg>
            </span>
            <span className="font-semibold tracking-tight">Coastline Landscaping</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-brand-offwhite/70">
            Licensed and insured landscaping contractor serving residential and
            commercial properties since {business.founded}.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-sage">
            Services
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-offwhite/80">
            {services.map((s) => (
              <li key={s.id}>
                <NavLink to="/services" className="hover:text-brand-offwhite">
                  {s.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-sage">
            Company
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-offwhite/80">
            <li>
              <NavLink to="/" className="hover:text-brand-offwhite">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/work" className="hover:text-brand-offwhite">
                Recent Work
              </NavLink>
            </li>
            <li>
              <NavLink to="/quote" className="hover:text-brand-offwhite">
                Get a Quote
              </NavLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-sage">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-offwhite/80">
            <li>
              <a href={business.phoneHref} className="hover:text-brand-offwhite">
                {business.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="hover:text-brand-offwhite">
                {business.email}
              </a>
            </li>
            <li>{business.address}</li>
            <li className="pt-2 text-brand-offwhite/60">{business.serviceArea}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-offwhite/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-brand-offwhite/60 md:flex-row md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </span>
          <span>Free estimates · Licensed &amp; insured · Locally owned</span>
        </div>
      </div>
    </footer>
  )
}
