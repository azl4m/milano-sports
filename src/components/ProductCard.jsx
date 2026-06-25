import { motion } from 'framer-motion'

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function ProductCard({ product }) {
  return (
    <motion.article
      variants={cardVariants}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-surface-raised ring-1 ring-white/5 transition-shadow hover:shadow-glow"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-surface">
            {product.badge}
          </span>
        )}

        {/* Case-study reveal: tucked below the frame, slides up on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-10 transition-transform duration-300 ease-out group-hover:translate-y-0">
          <p className="mb-3 text-sm leading-snug text-ink/90">{product.tagline}</p>
          <button
            type="button"
            className="flex items-center gap-2 text-sm font-semibold text-primary-light transition-colors hover:text-accent"
          >
            View Project
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-ink-muted">
          {product.category}
        </span>
        <h3 className="font-heading text-base font-semibold text-ink">{product.name}</h3>
      </div>
    </motion.article>
  )
}
