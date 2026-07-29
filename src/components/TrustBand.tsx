import { BUSINESS } from '../business'

const ITEMS = [
  {
    heading: 'Family owned since 1970',
    detail: `${BUSINESS.yearsInBusiness} years serving Lubbock — same family, same standards.`,
  },
  {
    heading: `BBB ${BUSINESS.bbbRating} rating`,
    detail: 'Accountable to the Better Business Bureau’s highest grade.',
  },
  {
    heading: `${BUSINESS.googleRating}★ on Google`,
    detail: `Rated ${BUSINESS.googleRating} by ${BUSINESS.googleReviewCount} customers.`,
  },
  {
    heading: 'Free estimates',
    detail: 'Know what it costs before we start. Always.',
  },
] as const

export default function TrustBand() {
  return (
    <section aria-label="Why Lubbock trusts Johnson Pumping" className="bg-cream-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.heading} className="border-t-4 border-brass-500 pt-4">
            <h3 className="font-display text-lg text-forest-800">{item.heading}</h3>
            <p className="mt-2 text-ink-700">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
