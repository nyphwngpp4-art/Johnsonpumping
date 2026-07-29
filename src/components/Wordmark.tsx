export default function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-display text-base tracking-wide whitespace-nowrap sm:text-xl ${
          light ? 'text-cream-50' : 'text-forest-800'
        }`}
      >
        Johnson Pumping
      </span>
      <span
        className={`mt-1 text-[0.65rem] font-semibold tracking-[0.25em] uppercase ${
          light ? 'text-brass-300' : 'text-brass-600'
        }`}
      >
        Est. 1970 &middot; Lubbock, TX
      </span>
    </span>
  )
}
