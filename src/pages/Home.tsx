import { NavLink } from 'react-router-dom'
import PlaceholderImage from '../components/PlaceholderImage'
import Reveal from '../components/Reveal'
import { business, yearsInBusiness } from '../data/business'
import { services } from '../data/services'

const trustPoints = [
  {
    title: 'Licensed & Insured',
    body: 'Fully licensed contractor carrying general liability and workers\u2019 comp coverage on every job.',
  },
  {
    title: `${yearsInBusiness} Years in Business`,
    body: `Serving Coastline County property owners since ${business.founded}, rain or shine.`,
  },
  {
    title: 'Free Estimates',
    body: 'No-obligation, on-site estimates for residential and commercial properties.',
  },
  {
    title: 'Locally Owned Crew',
    body: 'A small, steady crew — not a rotating cast of subcontractors.',
  },
]

export default function Home() {
  return (
    <div>
      <section className="border-b border-brand-charcoal/10 bg-brand-offwhite">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 md:items-center md:py-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-rust">
              Coastline County · Est. {business.founded}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-brand-charcoal md:text-5xl">
              Landscaping work that holds up, from a crew that shows up.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-brand-charcoal/75">
              Coastline Landscaping has maintained lawns, built hardscapes, and
              kept irrigation systems running for local homes and businesses
              for {yearsInBusiness} years. Licensed, insured, and built on
              repeat customers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <NavLink
                to="/quote"
                className="border border-brand-green bg-brand-green px-6 py-3 text-sm font-semibold text-brand-offwhite hover:bg-brand-green-dark"
              >
                Get a Free Estimate
              </NavLink>
              <a
                href={business.phoneHref}
                className="border border-brand-charcoal/30 px-6 py-3 text-sm font-semibold text-brand-charcoal hover:border-brand-charcoal"
              >
                Call {business.phone}
              </a>
            </div>
          </Reveal>

          <Reveal y={16}>
            <div className="grid grid-cols-2 gap-3">
              <PlaceholderImage
                tone="stone"
                icon="leaf"
                label="Before"
                className="aspect-[4/5] w-full"
              />
              <PlaceholderImage
                tone="sage"
                icon="landscape"
                label="After"
                className="aspect-[4/5] w-full"
              />
            </div>
            <p className="mt-3 text-center text-xs uppercase tracking-wide text-brand-charcoal/50">
              Recent yard renovation — Sandpiper Lane
            </p>
          </Reveal>
        </div>

        <div className="border-t border-brand-charcoal/10 bg-brand-green/5">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-3 px-6 py-4 text-xs font-medium uppercase tracking-wide text-brand-charcoal/70 md:grid-cols-4">
            <span>Licensed &amp; Insured</span>
            <span>{yearsInBusiness}+ Years Local</span>
            <span>Free Estimates</span>
            <span>Residential &amp; Commercial</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="max-w-2xl">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-rust">
            What We Do
          </h2>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-brand-charcoal md:text-3xl">
            Four core services, one accountable crew.
          </p>
        </Reveal>

        <Reveal
          staggerChildren
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => (
            <NavLink
              key={service.id}
              to={`/services#${service.id}`}
              className="group flex flex-col border border-brand-charcoal/15 bg-white p-6 transition-colors hover:border-brand-green"
            >
              <span className="text-lg font-semibold text-brand-charcoal">
                {service.title}
              </span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-brand-charcoal/70">
                {service.summary}
              </span>
              <span className="mt-4 text-sm font-semibold text-brand-green group-hover:underline">
                Learn more →
              </span>
            </NavLink>
          ))}
        </Reveal>
      </section>

      <section className="border-y border-brand-charcoal/10 bg-brand-stone/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Reveal className="max-w-2xl">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-rust">
              Why Property Owners Choose Us
            </h2>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-brand-charcoal md:text-3xl">
              Trust signals that actually matter.
            </p>
          </Reveal>

          <Reveal
            staggerChildren
            className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {trustPoints.map((point) => (
              <div key={point.title} className="border-t-2 border-brand-green pt-4">
                <h3 className="text-base font-semibold text-brand-charcoal">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/70">
                  {point.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-charcoal">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-brand-offwhite md:text-3xl">
              Ready to get your property in shape?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-brand-offwhite/70">
              Request a free, no-obligation estimate. Most quotes are
              scheduled within a week.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <NavLink
              to="/quote"
              className="border border-brand-sage bg-brand-sage px-6 py-3 text-sm font-semibold text-brand-charcoal hover:bg-brand-sage/90"
            >
              Get a Free Estimate
            </NavLink>
            <a
              href={business.phoneHref}
              className="border border-brand-offwhite/40 px-6 py-3 text-sm font-semibold text-brand-offwhite hover:border-brand-offwhite"
            >
              Call {business.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
