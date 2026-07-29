import { BUSINESS } from '../business'
import Wordmark from './Wordmark'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-brass-500 bg-cream-50/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" aria-label="Johnson Pumping, Inc. — back to top">
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-5">
          <a
            href={BUSINESS.phoneHref}
            className="hidden items-center gap-2 font-semibold text-forest-800 hover:text-forest-600 sm:flex"
          >
            <PhoneIcon />
            <span>{BUSINESS.phone}</span>
          </a>
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phone}`}
            className="flex items-center rounded-sm p-2 text-forest-800 hover:text-forest-600 sm:hidden"
          >
            <PhoneIcon />
          </a>
          <a
            href="#reminders"
            className="rounded-sm bg-forest-800 px-4 py-2 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-forest-700"
          >
            Schedule Service
          </a>
        </nav>
      </div>
    </header>
  )
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
    </svg>
  )
}
