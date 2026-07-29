import { BUSINESS } from '../business'
import PhotoPlaceholder from './PhotoPlaceholder'

export default function Residential() {
  return (
    <section id="residential" aria-labelledby="residential-heading" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-brass-600 uppercase">
            For homeowners
          </p>
          <h2 id="residential-heading" className="font-display text-2xl text-forest-800 sm:text-3xl">
            Septic tank pumping &amp; cleaning
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-700">
            <p>
              If your home is on a septic system, the tank quietly collects solids
              that never break down on their own. Pumping it out on a regular
              schedule is what keeps everything draining the way it should — and
              what protects your drain field from expensive damage.
            </p>
            <p>
              Most households need a pump-out every few years. How often depends on
              the size of your tank and how many people live in the house — a busy
              family fills a tank faster than a couple. If it's been a while since
              your last service, or you've never had one, that's the right time to
              call.
            </p>
            <p>
              We'll pump and clean the tank, tell you plainly what we found, and
              let you know when you should think about the next one. No pressure,
              no upsell — estimates are always free.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={BUSINESS.phoneHref}
              className="rounded-sm bg-forest-800 px-6 py-3 text-center font-semibold text-cream-50 shadow-sm transition-colors hover:bg-forest-700"
            >
              Call {BUSINESS.phone} for a free estimate
            </a>
            <a href="#reminders" className="text-center font-semibold text-forest-800 underline underline-offset-4 hover:text-forest-600">
              Or set up a pump-out reminder
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <PhotoPlaceholder label="Residential septic tank service" className="min-h-48 flex-1 rounded-sm" />
          <PhotoPlaceholder label="Technician at a Lubbock home" className="min-h-48 flex-1 rounded-sm" />
        </div>
      </div>
    </section>
  )
}
