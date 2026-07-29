interface PhotoPlaceholderProps {
  label: string
  className?: string
}

export default function PhotoPlaceholder({ label, className = '' }: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder for photo: ${label}`}
      className={`flex items-center justify-center border-2 border-dashed border-ink-500/40 bg-cream-200 ${className}`}
    >
      <span className="px-4 py-8 text-center text-sm font-medium text-ink-500">
        Photo: {label}
      </span>
    </div>
  )
}
