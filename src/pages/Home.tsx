import { NavLink } from 'react-router-dom'
import { images } from '../assets/images'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import { business, yearsInBusiness } from '../data/business'
import { services } from '../data/services'

const trustPoints = [
  {
    title: 'Licensed & Insured',
    body: "Fully licensed contractor carrying general liability and workers' comp coverage on every job.",
    emoji: '🛡️',
    accent: 'bg-brand-green',
  },
  {
    title: `${yearsInBusiness} Years in Business`,
    body: `Serving Coastline County property owners since ${business.founded}, rain or shine.`,
    emoji: '🌞',
    accent: 'bg-brand-sun',
  },
  {
    title: 'Free Estimates',
    body: 'No-obligation, on-site estimates for residential and commercial properties.',
    emoji: '📋',
    accent: 'bg-brand-sky',
  },
  {
    title: 'Locally Owned Crew',
    body: 'A small, steady crew — not a rotating cast of subcontractors.',
    emoji: '🚜',
    accent: 'bg-brand-coral',
  },
]

const serviceAccents: Record<string, { chip: string; border: string; rotate: string }> = {
  'lawn-care': { chip: 'bg-brand-green', border: 'hover:border-brand-green', rotate: 'hover:-rotate-1' },
  hardscaping: { chip: 'bg-brand-coral', border: 'hover:border-brand-coral', rotate: 'hover:rotate-1' },
  irrigation: { chip: 'bg-brand-sky', border: 'hover:border-brand-sky', rotate: 'hover:-rotate-1' },
  cleanup: { chip: 'bg-brand-sun', border: 'hover:border-brand-sun', rotate: 'hover:rotate-1' },
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="relative bg-brand-offwhite">
        <div className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full bg-brand-lime/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-24 h-64 w-64 rounded-full bg-brand-sky/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 md:items-center md:py-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-coral/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-brand-coral-dark">
              🌱 Coastline County · Est. {business.founded}
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-brand-charcoal md:text-6xl">
              Yards that make the
              <span className="relative mx-2 inline-block text-brand-green-dark">
                whole block
                <svg
                  className="absolute -bottom-2 left-0 w-full text-brand-sun"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path d="M2 9c40-8 156-8 196 0" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
              jealous.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-charcoal/75">
              Coastline Landscaping has maintained lawns, built hardscapes, and
              kept irrigation systems running for local homes and businesses
              for {yearsInBusiness} years. Licensed, insured, and built on
              repeat customers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <NavLink
                to="/quote"
                className="rounded-full bg-brand-coral px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-coral/30 transition-transform hover:-translate-y-0.5 hover:bg-brand-coral-dark"
              >
                Get a Free Estimate
              </NavLink>
              <a
                href={business.phoneHref}
                className="rounded-full border-2 border-brand-charcoal/15 px-7 py-3.5 text-sm font-bold text-brand-charcoal transition-colors hover:border-brand-green hover:text-brand-green-dark"
              >
                Call {business.phone}
              </a>
            </div>
          </Reveal>

          <Reveal y={16}>
            <div className="grid grid-cols-2 gap-4">
              <Photo
                src={images.overgrownCleanup}
                alt="Crew clearing overgrown grass along a property line"
                label="On the Job"
                className="aspect-[4/5] w-full rotate-2"
              />
              <Photo
                src={images.luxuryHome}
                alt="Manicured front yard with palm trees and paver driveway"
                label="The Result"
                className="aspect-[4/5] w-full -rotate-2"
              />
            </div>
            <p className="mt-4 text-center text-xs font-semibold uppercase tracking-wide text-brand-charcoal/50">
              The kind of work we do every week around Coastline County
            </p>
          </Reveal>
        </div>

        <div className="relative border-t-4 border-dashed border-brand-charcoal/10">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-6 py-6 md:grid-cols-4">
            {[
              { label: 'Licensed & Insured', color: 'bg-brand-green/10 text-brand-green-dark' },
              { label: `${yearsInBusiness}+ Years Local`, color: 'bg-brand-sun/20 text-brand-coral-dark' },
              { label: 'Free Estimates', color: 'bg-brand-sky/15 text-brand-sky' },
              { label: 'Residential & Commercial', color: 'bg-brand-coral/10 text-brand-coral-dark' },
            ].map((badge) => (
              <span
                key={badge.label}
                className={`rounded-full px-4 py-2 text-center text-xs font-bold uppercase tracking-wide ${badge.color}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-coral">
            What We Do
          </h2>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-brand-charcoal md:text-4xl">
            Four core services, one accountable crew.
          </p>
        </Reveal>

        <Reveal
          staggerChildren
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => {
            const accent = serviceAccents[service.id]
            return (
              <NavLink
                key={service.id}
                to={`/services#${service.id}`}
                className={`group flex flex-col rounded-3xl border-2 border-brand-charcoal/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl ${accent.border} ${accent.rotate}`}
              >
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl text-white ${accent.chip}`}>
                  ✦
                </span>
                <span className="mt-4 font-display text-lg font-bold text-brand-charcoal">
                  {service.title}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-brand-charcoal/70">
                  {service.summary}
                </span>
                <span className="mt-4 text-sm font-bold text-brand-green-dark group-hover:underline">
                  Learn more →
                </span>
              </NavLink>
            )
          })}
        </Reveal>
      </section>

      <section className="relative bg-brand-green-dark">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-brand-green/40 [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-16">
          <Reveal className="max-w-2xl">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-lime">
              Why Property Owners Choose Us
            </h2>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Trust signals that actually matter.
            </p>
          </Reveal>

          <Reveal
            staggerChildren
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {trustPoints.map((point) => (
              <div key={point.title} className="rounded-3xl bg-white/10 p-5 backdrop-blur-sm">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full text-lg ${point.accent}`}>
                  {point.emoji}
                </span>
                <h3 className="mt-4 text-base font-bold text-white">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {point.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-sun">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-charcoal md:text-3xl">
              Ready to get your property in shape?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-brand-charcoal/70">
              Request a free, no-obligation estimate. Most quotes are
              scheduled within a week.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <NavLink
              to="/quote"
              className="rounded-full bg-brand-charcoal px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Get a Free Estimate
            </NavLink>
            <a
              href={business.phoneHref}
              className="rounded-full border-2 border-brand-charcoal/30 px-7 py-3.5 text-sm font-bold text-brand-charcoal hover:border-brand-charcoal"
            >
              Call {business.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
