import { motion } from 'framer-motion'

export default function OurSecret() {
  return (
    <section
      id="story"
      className="relative border-b border-white/10 bg-[radial-gradient(120%_60%_at_40%_0%,rgba(255,107,74,0.08),rgba(0,0,0,0)_40%),#120A07]"
      aria-labelledby="secret-title"
    >
      <div className="max-w-screen-xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-7 items-center">
        <div className="relative h-80 rounded-xl overflow-hidden border border-white/10 bg-[radial-gradient(140%_140%_at_10%_10%,rgba(255,255,255,0.05),rgba(255,255,255,0)_46%),#140C09]">
          <div className="absolute inset-[-30%] bg-[conic-gradient(from_0deg,rgba(255,255,255,0.12),rgba(255,255,255,0)_30%,rgba(255,255,255,0.12)_60%,rgba(255,255,255,0)_90%)] blur-3xl opacity-80 animate-slow-spin" />
        </div>

        <div>
          <h2 id="secret-title" className="font-serif text-2xl md:text-3xl text-cream mb-2">
            The Bite-Sized Secret
          </h2>
          <p className="text-cream/90 max-w-prose">
            We don’t rush chemistry. Our butter is slowly browned to tease out hazelnut notes,
            our cacao is single-origin and stone‑refined, and our vanilla is hand‑harvested.
            Each batch is tuned for texture—crackle, chew, and melt—in perfect harmony.
          </p>
          <p className="text-cream/90 max-w-prose mt-3">
            Scroll to taste the story. We’ll reveal the craft as you move.
          </p>
        </div>
      </div>
    </section>
  )
}
