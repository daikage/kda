import { useState } from 'react'
import ProductCard from '../UI/ProductCard.jsx'

const CATEGORIES = [
  {
    title: 'The Cookie Lab',
    subtitle: 'Sea-salt chocolate, browned butter physics',
    accent: '#FF6B4A',
    image: '',
  },
  {
    title: 'Velvet Chocolates',
    subtitle: 'Ganaches, pralines, silks',
    accent: '#C27C42',
    image: '',
  },
  {
    title: 'Cloud Marshmallows',
    subtitle: 'Featherlight, vanilla-forward',
    accent: '#2E6F64',
    image: '',
  },
]

export default function ProductGrid() {
  const [activeColor, setActiveColor] = useState('transparent')
  const bg = activeColor === 'transparent' ? 'transparent' : `${activeColor}22`

  return (
    <section
      id="collection"
      className="relative border-b border-white/10"
      style={{
        background:
          activeColor === 'transparent'
            ? undefined
            : `linear-gradient(180deg, ${bg}, transparent 40%)`,
      }}
      aria-labelledby="products-title"
    >
      <div className="max-w-screen-xl mx-auto px-6 py-12 md:py-16">
        <div className="flex items-baseline justify-between mb-4">
          <h2 id="products-title" className="font-serif text-2xl md:text-3xl text-cream">
            Explore the Collection
          </h2>
          <span className="text-sm text-cream/70">Hover a category</span>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2">
          {CATEGORIES.map((c) => (
            <ProductCard
              key={c.title}
              title={c.title}
              subtitle={c.subtitle}
              image={c.image}
              accentColor={c.accent}
              onHover={setActiveColor}
              onLeave={() => setActiveColor('transparent')}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
