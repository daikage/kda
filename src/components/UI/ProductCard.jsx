export default function ProductCard({
  title,
  subtitle,
  image,
  accentColor = '#FF6B4A',
  onHover = () => {},
  onLeave = () => {},
}) {
  return (
    <article
      className="min-w-[280px] max-w-xs border border-white/10 rounded-xl overflow-hidden bg-white/5 hover:bg-white/[0.07] transition hover:-translate-y-1 hover:shadow-xl cursor-pointer"
      onMouseEnter={() => onHover(accentColor)}
      onMouseLeave={onLeave}
      onFocus={() => onHover(accentColor)}
      onBlur={onLeave}
      role="button"
      tabIndex={0}
      aria-label={title}
    >
      <div
        className="h-44 w-full bg-center bg-cover"
        style={{
          backgroundImage: image
            ? `url(${image})`
            : `linear-gradient(145deg, ${accentColor}22, transparent 60%)`,
        }}
      />
      <div className="p-4">
        <h3 className="font-serif text-lg text-cream">{title}</h3>
        <p className="text-sm text-cream/80">{subtitle}</p>
      </div>
    </article>
  )
}
