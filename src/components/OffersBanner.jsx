import { useTheme } from '../context/ThemeContext'

export default function OffersBanner() {
  const { theme } = useTheme()
  // Duplicate the list once so the looped translateX(-50%) keyframe
  // (defined in tailwind.config.js) wraps seamlessly.
  const items = [...theme.offers, ...theme.offers]

  return (
    <div
      id="offers"
      className="overflow-hidden bg-gradient-to-r from-primary-dark via-primary to-primary-dark py-3"
    >
      <div className="flex w-max animate-marquee gap-16">
        {items.map((offer, i) => (
          <span
            key={`${offer}-${i}`}
            className="whitespace-nowrap text-sm font-bold uppercase tracking-wide text-surface"
          >
            {offer}
          </span>
        ))}
      </div>
    </div>
  )
}
