import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import PlaceholderImage from '../components/PlaceholderImage'
import Reveal from '../components/Reveal'
import { galleryFilters, galleryItems } from '../data/gallery'
import { services } from '../data/services'

const iconByCategory = {
  'lawn-care': 'leaf',
  hardscaping: 'wall',
  irrigation: 'sprinkler',
  cleanup: 'landscape',
} as const

const labelByCategory = Object.fromEntries(
  services.map((s) => [s.id, s.title]),
) as Record<string, string>

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof galleryFilters)[number]['id']>('all')

  const items = useMemo(
    () =>
      filter === 'all'
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  )

  return (
    <div>
      <section className="border-b border-brand-charcoal/10 bg-brand-green text-brand-offwhite">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sage">
            Recent Work
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            A look at properties we've worked on.
          </h1>
          <p className="mt-4 max-w-xl text-brand-offwhite/80">
            A sample of recent lawn care, hardscaping, irrigation, and cleanup
            projects around Coastline County.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-wrap gap-2">
          {galleryFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`border px-4 py-2 text-sm font-medium transition-colors ${
                filter === f.id
                  ? 'border-brand-green bg-brand-green text-brand-offwhite'
                  : 'border-brand-charcoal/20 text-brand-charcoal/70 hover:border-brand-green hover:text-brand-green'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <Reveal
          key={filter}
          staggerChildren
          staggerDelay={60}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <div key={item.id} className="border border-brand-charcoal/15 bg-white">
              <PlaceholderImage
                tone={item.tone}
                icon={iconByCategory[item.category]}
                className="aspect-[4/3] w-full"
              />
              <div className="p-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-rust">
                  {labelByCategory[item.category]}
                </span>
                <h3 className="mt-1 text-base font-semibold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-brand-charcoal/60">
                  {item.location}
                </p>
              </div>
            </div>
          ))}
        </Reveal>

        {items.length === 0 && (
          <p className="mt-10 text-sm text-brand-charcoal/60">
            No projects found for this category yet.
          </p>
        )}
      </section>

      <section className="border-t border-brand-charcoal/10 bg-brand-stone/40">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-brand-charcoal">
              Want your property to look like this?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-brand-charcoal/70">
              Get a free, no-obligation estimate for your project.
            </p>
          </div>
          <NavLink
            to="/quote"
            className="border border-brand-green bg-brand-green px-6 py-3 text-sm font-semibold text-brand-offwhite hover:bg-brand-green-dark"
          >
            Get a Free Estimate
          </NavLink>
        </div>
      </section>
    </div>
  )
}
