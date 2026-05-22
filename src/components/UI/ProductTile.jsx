export default function ProductTile({ product }) {
  const { title, subtitle, price, image, accent = '#FF6B4A' } = product
  return (
    <article className="group border border-white/10 rounded-xl overflow-hidden bg-white/5 hover:bg-white/[0.07] transition hover:-translate-y-1 hover:shadow-xl">
      <div
        className="h-56 w-full bg-center bg-cover"
        style={{
          backgroundImage: image
            ? `url(${image})`
            : `linear-gradient(145deg, ${accent}22, transparent 60%)`,
        }}
        aria-hidden="true"
      />
      <div className="p-4">
        <h3 className="font-serif text-lg text-cream">{title}</h3>
        <p className="text-sm text-cream/80">{subtitle}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-cream font-semibold">${price}</span>
          <button
            type="button"
            className="inline-flex items-center rounded-full border border-white/10 bg-apricot/15 px-3 py-1.5 text-sm font-semibold text-cream shadow-[0_2px_10px_rgba(255,107,74,0.18)] transition hover:shadow-[0_6px_16px_rgba(255,107,74,0.28)] focus:outline-none focus:ring-2 focus:ring-apricot"
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div
        className="h-0.5"
        style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
        aria-hidden="true"
      />
    </article>
  )
}
