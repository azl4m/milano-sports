import { Link } from 'react-router-dom'
import { defaultBusinessType } from '../config/themeConfig'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-surface text-ink">
      <h1 className="font-heading text-4xl font-bold">404</h1>
      <p className="text-ink-muted">This page doesn&apos;t exist.</p>
      <Link
        to={`/${defaultBusinessType}`}
        className="rounded-full bg-primary px-6 py-2.5 font-semibold text-surface"
      >
        Back to Home
      </Link>
    </div>
  )
}
