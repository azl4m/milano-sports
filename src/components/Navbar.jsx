import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { theme, businessType } = useTheme()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-surface/90 backdrop-blur-md shadow-glow' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to={`/${businessType}`} className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-heading text-lg font-bold text-surface">
            {theme.logoMark}
          </span>
          <span className="font-heading text-xl font-bold tracking-tight text-ink">
            {theme.businessName}
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {theme.navLinks.map((link) => (
            <a
              key={link}
              href={link === 'Work' ? '#work' : `#${link.toLowerCase()}`}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#offers"
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-surface transition-transform hover:scale-105 active:scale-95"
        >
          {theme.contactCta}
        </a>
      </nav>
    </motion.header>
  )
}
