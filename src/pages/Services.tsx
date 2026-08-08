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
  cleanup: 'rust',
} as const

export default function Services() {
  return (
    <div>
      <section className="border-b border-brand-charcoal/10 bg-brand-green text-brand-offwhite">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sage">
            Our Services
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Straightforward landscaping services, done right.
          </h1>
          <p className="mt-4 max-w-xl text-brand-offwhite/80">
            Four service lines, one crew that stands behind the work. No
            subcontracted surprises.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-14">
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
                  <h2 className="text-2xl font-semibold tracking-tight text-brand-charcoal">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-brand-charcoal/75">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm text-brand-charcoal/80">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brand-rust" />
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

      <section className="border-t border-brand-charcoal/10 bg-brand-stone/40">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-brand-charcoal">
              Not sure which service fits your property?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-brand-charcoal/70">
              Tell us what you're dealing with and we'll recommend a plan
              during your free estimate.
            </p>
          </div>
          <NavLink
            to="/quote"
            className="border border-brand-green bg-brand-green px-6 py-3 text-sm font-semibold text-brand-offwhite hover:bg-brand-green-dark"
          >
            Request a Free Estimate
          </NavLink>
        </div>
      </section>
    </div>
  )
}
