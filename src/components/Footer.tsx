import { BUSINESS } from '../business'
import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-cream-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <Wordmark light />
          <address className="space-y-2 text-sm not-italic">
            <p>{BUSINESS.address}</p>
            <p>
              <a href={BUSINESS.phoneHref} className="font-semibold text-brass-300 underline underline-offset-2 hover:text-brass-400">
                {BUSINESS.phone}
              </a>
            </p>
            <p>{BUSINESS.hours}</p>
          </address>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-cream-200/20 pt-6 text-xs text-cream-200/70 sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name} All rights reserved.
          </p>
          <p>Site by Agavi AI</p>
        </div>
      </div>
    </footer>
  )
}
