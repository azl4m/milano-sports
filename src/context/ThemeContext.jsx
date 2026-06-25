import { createContext, useContext, useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { themeConfig, defaultBusinessType, isValidBusinessType } from '../config/themeConfig'

const ThemeContext = createContext(null)

// Maps a theme's color keys to the CSS variable names consumed by
// tailwind.config.js (colors.primary, colors.accent, etc.). Keeping the
// mapping in one place means a new business config only has to supply
// plain color values, not raw CSS variable names.
const CSS_VAR_MAP = {
  primary: '--color-primary',
  primaryLight: '--color-primary-light',
  primaryDark: '--color-primary-dark',
  accent: '--color-accent',
  accentLight: '--color-accent-light',
  surface: '--color-surface',
  surfaceRaised: '--color-surface-raised',
  ink: '--color-ink',
  inkMuted: '--color-ink-muted',
}

function applyThemeToDocument(theme) {
  const root = document.documentElement
  Object.entries(theme.colors).forEach(([key, value]) => {
    const cssVar = CSS_VAR_MAP[key]
    if (cssVar) root.style.setProperty(cssVar, value)
  })
  root.style.setProperty('--font-heading', theme.fonts.heading)
  root.style.setProperty('--font-body', theme.fonts.body)
  document.title = theme.businessName
}

export function ThemeProvider({ children }) {
  const { businessType } = useParams()
  const resolvedType = isValidBusinessType(businessType) ? businessType : defaultBusinessType
  const theme = themeConfig[resolvedType]

  // Re-skin the document the moment the route's businessType changes —
  // this is what lets /sports and /tech serve the same bundle as two
  // visually distinct storefronts.
  useEffect(() => {
    applyThemeToDocument(theme)
  }, [theme])

  const value = useMemo(() => ({ theme, businessType: resolvedType }), [theme, resolvedType])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
  return ctx
}
