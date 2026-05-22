import { products } from '../data/products.js'
import ProductTile from '../components/UI/ProductTile.jsx'

export default function Products() {
  return (
    <section className="border-b border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 py-12 md:py-16">
        <header className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl text-cream mb-2">All Products</h1>
          <p className="text-cream/80 max-w-prose">
            From sea‑salt chocolate to cloud-soft marshmallows—browse the full KDA collection.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => (
            <ProductTile key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}