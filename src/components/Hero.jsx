import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Hero() {
  const { theme } = useTheme()
  const sectionRef = useRef(null)

  // Track scroll progress across the hero's own height so the background
  // dims and gently parallaxes as the user scrolls past it, instead of
  // relying on a fixed/expensive whole-page scroll listener.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.95])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={sectionRef} className="relative h-screen min-h-[640px] w-full overflow-hidden">
      {/* Parallax background photo */}
<motion.div
  className="absolute inset-0 z-[-30] bg-cover bg-center"
  style={{
    // 1. Wrap the dynamic variable in single quotes
    backgroundImage: `url('${theme.hero.backgroundImage}')`, 
    // 2. Animate the background position, not the 'y' axis of the div
    backgroundPositionY: bgY, 
  }}
/>

{/* Constant vignette so headline/CTA stay readable over any photo */}
<div className="absolute inset-0 z-[-20] bg-hero-gradient" />

{/* Dims further the more you scroll, so content below reads cleanly */}
<motion.div
  className="absolute inset-0 z-[-10] bg-surface"
  style={{ opacity: overlayOpacity }}
/>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-center px-6"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.span
            variants={itemVariants}
            className="mb-5 inline-flex items-center rounded-full border border-primary-light/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-light"
          >
            {theme.hero.eyebrow}
          </motion.span>

          <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
            {theme.hero.titleLines.map((line, i) => (
              <motion.span key={line} variants={itemVariants} className="block">
                {i === theme.hero.titleLines.length - 1 ? (
                  <span className="text-primary">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted"
          >
            {theme.hero.subtitle}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-9 flex flex-wrap items-center gap-4">
            <motion.a
              href="#work"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden rounded-full bg-primary px-8 py-3.5 font-semibold text-surface shadow-glow transition-shadow hover:shadow-lg"
            >
              {theme.hero.ctaPrimary}
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-ink/30 px-8 py-3.5 font-semibold text-ink backdrop-blur-sm transition-colors hover:border-ink hover:bg-ink/10"
            >
              {theme.hero.ctaSecondary}
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="h-10 w-6 rounded-full border-2 border-ink/40 p-1"
        >
          <div className="h-2 w-1.5 rounded-full bg-ink/70" />
        </motion.div>
      </motion.div>
    </section>
  )
}
