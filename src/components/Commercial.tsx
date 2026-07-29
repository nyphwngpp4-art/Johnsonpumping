import { BUSINESS } from '../business'
import PhotoPlaceholder from './PhotoPlaceholder'

const SERVICES = [
  {
    title: 'Grease trap waste removal',
    body: 'Routine pump-outs for restaurants and commercial kitchens keep traps working, keep lines clear, and keep you ready for inspection day.',
  },
  {
    title: 'Sewer jetting',
    body: 'High-pressure jetting clears grease, sludge, and buildup from sewer lines before a slow drain becomes a shutdown.',
  },
  {
    title: 'Video pipe inspection',
    body: 'A camera down the line shows exactly what’s going on — no guesswork, no digging until you know what you’re dealing with.',
  },
  {
    title: 'Automotive shop & car wash waste',
    body: 'Scheduled waste removal for shop pits, sand traps, and car wash reclaim systems, handled properly and on a routine that fits your operation.',
  },
] as const

export default function Commercial() {
  return (
    <section
      id="commercial"
      aria-labelledby="commercial-heading"
      className="scroll-mt-20 bg-forest-900 text-cream-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-brass-300 uppercase">
          For restaurants, shops &amp; property managers
        </p>
        <h2 id="commercial-heading" className="font-display text-2xl sm:text-3xl">
          Commercial accounts, handled on schedule
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-cream-200">
          When waste service slips, it becomes a compliance problem and then a
          business problem. We set commercial customers up on routine maintenance
          so it simply never gets that far — and we've been doing it for Lubbock
          businesses for decades.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <article key={s.title} className="border-l-4 border-brass-500 bg-forest-800 p-5 sm:p-6">
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-cream-200">{s.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_3fr] lg:items-center">
          <PhotoPlaceholder
            label="Grease trap service at a Lubbock restaurant"
            className="min-h-48 rounded-sm border-ink-500/0 border-cream-200/40 bg-forest-800 text-cream-200 [&_span]:text-cream-200/80"
          />
          <div>
            <p className="text-lg text-cream-200">
              Multi-family properties, restaurant groups, automotive shops, car
              washes — if it needs pumping on a schedule, we can quote it.
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-5 inline-block rounded-sm bg-brass-500 px-6 py-3 font-semibold text-forest-950 shadow-sm transition-colors hover:bg-brass-400"
            >
              Call {BUSINESS.phone} — ask for {BUSINESS.contact}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
