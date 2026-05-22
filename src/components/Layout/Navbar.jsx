import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-espresso/60 border-b border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-baseline gap-2 text-cream no-underline">
          <span className="font-serif font-bold tracking-wide text-xl">KDA</span>
          <span className="text-xs opacity-70">Confectionery, Redefined.</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/products" className="text-cream/80 hover:text-cream transition">
            Collection
          </Link>
          <Link to="/#story" className="text-cream/80 hover:text-cream transition">
            Our Story
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center rounded-full border border-white/10 bg-pine/20 px-4 py-2 font-semibold text-cream shadow-[0_6px_18px_rgba(46,111,100,0.18)] transition hover:shadow-[0_10px_28px_rgba(46,111,100,0.28)] focus:outline-none focus:ring-2 focus:ring-pine"
          >
            Explore
          </Link>
        </nav>
      </div>
    </header>
  )
}
