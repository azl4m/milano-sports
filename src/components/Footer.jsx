import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { theme } = useTheme()

  return (
    <footer id="contact" className="border-t border-white/10 bg-surface-raised">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-heading text-sm font-bold text-surface">
              {theme.logoMark}
            </span>
            <span className="font-heading text-lg font-bold text-ink">{theme.businessName}</span>
          </div>
          <p className="text-sm text-ink-muted">
            &copy; {new Date().getFullYear()} {theme.businessName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
