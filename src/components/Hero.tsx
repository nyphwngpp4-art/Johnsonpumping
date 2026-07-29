import { BUSINESS } from '../business'
import PhotoPlaceholder from './PhotoPlaceholder'

export default function Hero() {
  return (
    <section className="bg-forest-800 text-cream-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[3fr_2fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-brass-300 uppercase">
            Family owned &amp; operated since {BUSINESS.established}
          </p>
          <h1 className="font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            {BUSINESS.yearsInBusiness} years keeping Lubbock's septic systems and grease traps running right.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cream-200">
            Septic pumping for homeowners. Grease trap service, sewer jetting, and
            video pipe inspection for restaurants, shops, and commercial properties.
            Free estimates — just call.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#residential"
              className="rounded-sm bg-brass-500 px-6 py-3 text-center font-semibold text-forest-950 shadow-sm transition-colors hover:bg-brass-400"
            >
              Residential Service
            </a>
            <a
              href="#commercial"
              className="rounded-sm border-2 border-cream-50/70 px-6 py-3 text-center font-semibold text-cream-50 transition-colors hover:border-cream-50 hover:bg-forest-700"
            >
              Commercial Accounts
            </a>
          </div>
          <p className="mt-6 text-sm text-cream-200">
            Call{' '}
            <a href={BUSINESS.phoneHref} className="font-semibold text-brass-300 underline underline-offset-2 hover:text-brass-400">
              {BUSINESS.phone}
            </a>{' '}
            &middot; {BUSINESS.hours}
          </p>
        </div>
        <PhotoPlaceholder
          label="Johnson Pumping truck on site in Lubbock"
          className="min-h-56 rounded-sm lg:min-h-72"
        />
      </div>
    </section>
  )
}
