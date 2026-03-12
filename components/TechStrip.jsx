const items = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'WordPress',
  'MySQL', 'Git', 'Nginx', 'Bootstrap', 'SASS', 'PHP', 'jQuery',
  'SEO', 'JSON-LD', 'Linux', 'SSH', 'WooCommerce', 'Elementor',
]

export default function TechStrip() {
  const doubled = [...items, ...items]
  return (
    <div className="bg-accent py-3 overflow-hidden relative">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 text-white/90 font-display font-bold text-sm uppercase tracking-wider shrink-0">
            {item}
            <span className="text-white/40 text-lg">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
