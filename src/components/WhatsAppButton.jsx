import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function WhatsAppButton() {
  const { theme } = useTheme()
  const href = `https://wa.me/${theme.whatsappNumber}?text=${encodeURIComponent(theme.whatsappMessage)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center"
    >
      {/* Blinking ring — pings outward continuously to draw the eye */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60" />

      <motion.span
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg"
      >
        <svg viewBox="0 0 24 24" fill="white" className="h-7 w-7">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.13 0 4.14.83 5.65 2.34a7.95 7.95 0 0 1 2.34 5.65c0 4.41-3.59 8-8 8h-.01c-1.47 0-2.91-.4-4.17-1.16l-.3-.18-2.95.78.79-2.87-.19-.3a7.91 7.91 0 0 1-1.21-4.23c0-4.41 3.59-8 8-8zm-3.21 4.6c-.16 0-.42.06-.62.31-.21.25-.81.79-.81 1.91 0 1.13.83 2.22.95 2.38.12.16 1.61 2.5 4.05 3.4 2.02.76 2.43.61 2.86.56.44-.05 1.42-.58 1.62-1.14.2-.55.2-1.03.14-1.13-.06-.1-.23-.16-.49-.28-.26-.12-1.53-.75-1.77-.84-.24-.09-.41-.13-.59.13-.17.26-.67.84-.82 1.01-.15.17-.31.19-.57.07-.26-.12-1.1-.4-2.1-1.27-.78-.68-1.31-1.52-1.46-1.78-.15-.26-.02-.4.11-.53.13-.13.29-.34.43-.51.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.5-1.21-.7-1.66-.16-.36-.32-.44-.49-.45z" />
        </svg>
      </motion.span>
    </a>
  )
}
