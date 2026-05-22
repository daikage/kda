import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative border-b border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center min-h-[70vh]">
        <div>
          <div className="uppercase tracking-[0.12em] text-xs text-cream/70 mb-3">
            Small Batch • Single-Origin • Hand-Finished
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-cream mb-4">
            KDA. Confectionery, Redefined.
          </h1>
          <p className="text-cream/85 max-w-prose mb-6">
            Editorial craftsmanship meets melt-in-mouth indulgence. Sea-salt chocolate chip
            cookies, velvet ganaches, and cloud-soft marshmallows—engineered to perfection.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center rounded-full border border-white/10 bg-pine/20 px-5 py-2.5 font-semibold text-cream shadow-[0_6px_18px_rgba(46,111,100,0.18)] transition hover:shadow-[0_10px_28px_rgba(46,111,100,0.28)] focus:outline-none focus:ring-2 focus:ring-pine"
            >
              Explore the Collection
            </Link>
            <Link to="/#story" className="text-cream/85 hover:text-cream transition">
              Our ethos →
            </Link>
          </div>
        </div>

        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-[radial-gradient(120%_120%_at_20%_20%,rgba(255,255,255,0.06),rgba(255,255,255,0)_45%),#120A07] grid place-items-center">
          <div
            className="w-[72%] aspect-square rounded-full"
            style={{
              background:
                'conic-gradient(from 210deg, #6B3A20, #5A2F18, #7A4A2E, #3B2114, #6B3A20)',
              boxShadow:
                'inset 0 30px 80px rgba(0,0,0,0.45), 0 40px 100px rgba(0,0,0,0.45)',
              filter: 'contrast(1.08) saturate(1.06)',
            }}
          />
        </div>
      </div>
    </section>
  )
}
