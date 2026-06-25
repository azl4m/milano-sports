import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import ProductCard from './ProductCard'

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export default function ProductGrid() {
  const { theme } = useTheme()
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return theme.products
    return theme.products.filter((product) => product.category === activeCategory)
  }, [theme.products, activeCategory])

  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            {theme.showcase.heading}
          </h2>
          <p className="mt-2 text-ink-muted">{theme.showcase.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {theme.categories.map((category) => {
            const isActive = category === activeCategory
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-surface'
                    : 'bg-surface-raised text-ink-muted hover:text-ink'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      <motion.div
        key={activeCategory}
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="scrollbar-hide -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
      >
        {filteredProducts.map((product) => (
          <div key={product.id} className="w-[75vw] max-w-xs shrink-0 snap-start sm:w-auto sm:max-w-none">
            <ProductCard product={product} />
          </div>
        ))}
      </motion.div>
    </section>
  )
}
