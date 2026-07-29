import { useState } from 'react'
import type { FormEvent } from 'react'

type PropertyType = 'home' | 'restaurant' | 'shop' | 'carwash'

interface ReminderRequest {
  name: string
  phone: string
  propertyType: PropertyType
  lastServiceDate: string // optional, '' when not provided
}

// TODO(production): replace this stub with a POST to the Agavi reminder
// automation webhook. The webhook stores the contact, computes the next
// service window from property type + last service date, and schedules
// the SMS/call reminder sequence.
async function submitReminderRequest(request: ReminderRequest): Promise<void> {
  void request
  await new Promise((resolve) => setTimeout(resolve, 600))
}

const PROPERTY_OPTIONS: Array<{ value: PropertyType; label: string }> = [
  { value: 'home', label: 'Home (septic system)' },
  { value: 'restaurant', label: 'Restaurant (grease trap)' },
  { value: 'shop', label: 'Automotive shop' },
  { value: 'carwash', label: 'Car wash' },
]

export default function ReminderSignup() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('submitting')
    await submitReminderRequest({
      name: String(data.get('name') ?? ''),
      phone: String(data.get('phone') ?? ''),
      propertyType: (data.get('propertyType') as PropertyType) ?? 'home',
      lastServiceDate: String(data.get('lastServiceDate') ?? ''),
    })
    setStatus('done')
  }

  return (
    <section
      id="reminders"
      aria-labelledby="reminders-heading"
      className="scroll-mt-20 border-y-4 border-brass-500 bg-cream-50"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-brass-600 uppercase">
            Never miss a pump-out
          </p>
          <h2 id="reminders-heading" className="font-display text-2xl text-forest-800 sm:text-3xl">
            We'll remember your next service so you don't have to
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-700">
            Septic tanks and grease traps don't send a warning before they're
            full. Tell us who you are and what kind of property you have, and
            we'll reach out when your next pump-out is coming due — before it
            turns into a backup.
          </p>
          <p className="mt-3 text-lg leading-relaxed text-ink-700">
            No spam, no obligation. Just a heads-up from the folks who've been
            doing this since 1970.
          </p>
        </div>

        {status === 'done' ? (
          <div
            role="status"
            className="rounded-sm border-2 border-forest-800 bg-forest-800 p-8 text-cream-50"
          >
            <h3 className="font-display text-xl">You're on the list.</h3>
            <p className="mt-3 text-lg text-cream-200">
              We'll remind you when your next service is due.
            </p>
            <p className="mt-3 text-cream-200">
              Need something sooner? Call us at{' '}
              <a href="tel:+18068634777" className="font-semibold text-brass-300 underline underline-offset-2">
                806-863-4777
              </a>
              .
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            aria-describedby="reminders-heading"
            className="rounded-sm border border-cream-300 bg-cream-100 p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5">
              <div>
                <label htmlFor="reminder-name" className="mb-1 block font-semibold text-forest-800">
                  Name
                </label>
                <input
                  id="reminder-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full rounded-sm border border-ink-500/50 bg-cream-50 px-3 py-2.5 text-ink-900 focus:border-forest-700 focus:ring-2 focus:ring-forest-700/30 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reminder-phone" className="mb-1 block font-semibold text-forest-800">
                  Phone
                </label>
                <input
                  id="reminder-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className="w-full rounded-sm border border-ink-500/50 bg-cream-50 px-3 py-2.5 text-ink-900 focus:border-forest-700 focus:ring-2 focus:ring-forest-700/30 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reminder-property" className="mb-1 block font-semibold text-forest-800">
                  Property type
                </label>
                <select
                  id="reminder-property"
                  name="propertyType"
                  required
                  className="w-full rounded-sm border border-ink-500/50 bg-cream-50 px-3 py-2.5 text-ink-900 focus:border-forest-700 focus:ring-2 focus:ring-forest-700/30 focus:outline-none"
                >
                  {PROPERTY_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="reminder-last-service" className="mb-1 block font-semibold text-forest-800">
                  Last service date{' '}
                  <span className="font-normal text-ink-500">(optional)</span>
                </label>
                <input
                  id="reminder-last-service"
                  name="lastServiceDate"
                  type="date"
                  className="w-full rounded-sm border border-ink-500/50 bg-cream-50 px-3 py-2.5 text-ink-900 focus:border-forest-700 focus:ring-2 focus:ring-forest-700/30 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="rounded-sm bg-forest-800 px-6 py-3 font-semibold text-cream-50 shadow-sm transition-colors hover:bg-forest-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? 'Signing you up…' : 'Remind me'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
