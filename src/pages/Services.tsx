import { NavLink } from 'react-router-dom'
import PlaceholderImage from '../components/PlaceholderImage'
import Reveal from '../components/Reveal'
import { services } from '../data/services'

const icons = {
  'lawn-care': 'leaf',
  hardscaping: 'wall',
  irrigation: 'sprinkler',
  cleanup: 'landscape',
} as const

const tones = {
  'lawn-care': 'green',
  hardscaping: 'stone',
  irrigation: 'sage',
  cleanup: 'sun',
} as const

const dotColors = {
  'lawn-care': 'bg-brand-green',
  hardscaping: 'bg-brand-coral',
  irrigation: 'bg-brand-sky',
  cleanup: 'bg-brand-sun',
} as const

export default function Services() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green via-brand-green-dark to-brand-sky text-brand-offwhite">
        <div className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 rounded-full bg-brand-sun/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 py-14">
          <p className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-lime">
            Our Services
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight md:text-5xl">
            Straightforward landscaping services, done right.
          </h1>
          <p className="mt-4 max-w-xl text-brand-offwhite/85">
            Four service lines, one crew that stands behind the work. No
            subcontracted surprises.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-16">
          {services.map((service, index) => (
            <Reveal key={service.id} id={service.id}>
              <div
                className={`grid gap-8 md:grid-cols-2 md:items-center ${
                  index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                <PlaceholderImage
                  tone={tones[service.id]}
                  icon={icons[service.id]}
                  label={service.title}
                  className="aspect-[16/10] w-full"
                />
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-brand-charcoal md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-brand-charcoal/75">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-3 text-sm font-medium text-brand-charcoal/80">
                        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotColors[service.id]}`} />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-brand-coral">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              Not sure which service fits your property?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-white/85">
              Tell us what you're dealing with and we'll recommend a plan
              during your free estimate.
            </p>
          </div>
          <NavLink
            to="/quote"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-coral-dark shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Request a Free Estimate
          </NavLink>
        </div>
      </section>
    </div>
  )
}
