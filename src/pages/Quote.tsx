import { useState, type FormEvent } from 'react'
import Reveal from '../components/Reveal'
import { business } from '../data/business'
import { services } from '../data/services'

export default function Quote() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <section className="border-b border-brand-charcoal/10 bg-brand-green text-brand-offwhite">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sage">
            Get a Quote
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Request your free estimate.
          </h1>
          <p className="mt-4 max-w-xl text-brand-offwhite/80">
            Tell us a bit about your property and what you need. We'll follow
            up within one business day to schedule a walkthrough.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <Reveal as="div" className="md:col-span-2">
            {submitted ? (
              <div className="border border-brand-green bg-brand-green/5 p-8">
                <h2 className="text-xl font-semibold text-brand-charcoal">
                  Thanks — your request was received.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/75">
                  A member of our team will call or email you within one
                  business day to schedule your free estimate. If it's
                  urgent, call us directly at{' '}
                  <a href={business.phoneHref} className="font-semibold text-brand-green underline">
                    {business.phone}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-brand-charcoal/15 bg-white p-6 md:p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-brand-charcoal">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      className="border border-brand-charcoal/25 bg-brand-offwhite px-3 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-charcoal/40 focus:border-brand-green focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-sm font-medium text-brand-charcoal">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="(555) 000-0000"
                      className="border border-brand-charcoal/25 bg-brand-offwhite px-3 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-charcoal/40 focus:border-brand-green focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label htmlFor="email" className="text-sm font-medium text-brand-charcoal">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="jane@example.com"
                      className="border border-brand-charcoal/25 bg-brand-offwhite px-3 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-charcoal/40 focus:border-brand-green focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="service" className="text-sm font-medium text-brand-charcoal">
                      Service Needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      defaultValue=""
                      className="border border-brand-charcoal/25 bg-brand-offwhite px-3 py-2.5 text-sm text-brand-charcoal focus:border-brand-green focus:outline-none"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="propertySize" className="text-sm font-medium text-brand-charcoal">
                      Property Size (approx.)
                    </label>
                    <input
                      id="propertySize"
                      name="propertySize"
                      type="text"
                      placeholder="e.g. 0.25 acre, 2,000 sq ft"
                      className="border border-brand-charcoal/25 bg-brand-offwhite px-3 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-charcoal/40 focus:border-brand-green focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label htmlFor="notes" className="text-sm font-medium text-brand-charcoal">
                      Project Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      placeholder="Tell us about your property and what you're looking to have done."
                      className="border border-brand-charcoal/25 bg-brand-offwhite px-3 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-charcoal/40 focus:border-brand-green focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 w-full border border-brand-green bg-brand-green px-6 py-3 text-sm font-semibold text-brand-offwhite hover:bg-brand-green-dark sm:w-auto"
                >
                  Request Free Estimate
                </button>
                <p className="mt-3 text-xs text-brand-charcoal/50">
                  This is a demo form — no information is transmitted.
                </p>
              </form>
            )}
          </Reveal>

          <Reveal as="aside" y={16} className="flex flex-col gap-8">
            <div className="border-t-2 border-brand-rust pt-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-charcoal">
                Service Area
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/70">
                {business.serviceArea}.
              </p>
            </div>

            <div className="border-t-2 border-brand-rust pt-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-charcoal">
                Contact
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-brand-charcoal/70">
                <li>
                  <a href={business.phoneHref} className="font-medium text-brand-charcoal hover:text-brand-green">
                    {business.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${business.email}`} className="hover:text-brand-green">
                    {business.email}
                  </a>
                </li>
                <li>{business.address}</li>
              </ul>
            </div>

            <div className="border-t-2 border-brand-rust pt-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-charcoal">
                Office Hours
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-brand-charcoal/70">
                {business.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="font-medium text-brand-charcoal">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
