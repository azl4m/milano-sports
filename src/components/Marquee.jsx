import { useTheme } from '../context/ThemeContext'

export default function Marquee() {
  const { theme } = useTheme()
  // Duplicate the list once so the looped translateX(-50%) keyframe
  // (defined in tailwind.config.js) wraps seamlessly.
  const items = [...theme.marquee, ...theme.marquee]

  return (
    <div className="overflow-hidden border-y border-white/10 bg-surface-raised py-3">
      <div className="flex w-max animate-marquee gap-12">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wide text-ink-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
