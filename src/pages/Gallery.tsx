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

const filterColors: Record<string, string> = {
  all: 'bg-brand-charcoal text-white',
  'lawn-care': 'bg-brand-green text-white',
  hardscaping: 'bg-brand-coral text-white',
  irrigation: 'bg-brand-sky text-white',
  cleanup: 'bg-brand-sun text-brand-charcoal',
}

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
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-sky via-brand-green to-brand-green-dark text-brand-offwhite">
        <div className="pointer-events-none absolute -left-10 top-0 h-56 w-56 rounded-full bg-brand-pink/25 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 py-14">
          <p className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-lime">
            Recent Work
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight md:text-5xl">
            A look at properties we've worked on.
          </h1>
          <p className="mt-4 max-w-xl text-brand-offwhite/85">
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
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                filter === f.id
                  ? `${filterColors[f.id]} shadow-md`
                  : 'bg-brand-charcoal/5 text-brand-charcoal/60 hover:bg-brand-charcoal/10'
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
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-3xl border-2 border-brand-charcoal/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <PlaceholderImage
                tone={item.tone}
                icon={iconByCategory[item.category]}
                rounded={false}
                className="aspect-[4/3] w-full"
              />
              <div className="p-5">
                <span className="text-xs font-bold uppercase tracking-wide text-brand-coral">
                  {labelByCategory[item.category]}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-brand-charcoal">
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

      <section className="bg-brand-lime/30">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-brand-charcoal">
              Want your property to look like this?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-brand-charcoal/70">
              Get a free, no-obligation estimate for your project.
            </p>
          </div>
          <NavLink
            to="/quote"
            className="rounded-full bg-brand-green-dark px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Get a Free Estimate
          </NavLink>
        </div>
      </section>
    </div>
  )
}
