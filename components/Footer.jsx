export default function Footer() {
  return (
    <footer className="bg-ink text-white/40 py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div>
          <span className="font-display font-bold text-white">
            <span className="text-accent">A</span>A
          </span>
          <span className="ml-3">© {new Date().getFullYear()} Ashish Agrawal. All rights reserved.</span>
        </div>
        <div className="flex gap-6">
          {['#about', '#skills', '#experience', '#projects', '#contact'].map(href => (
            <a key={href} href={href} className="capitalize hover:text-accent transition-colors">
              {href.replace('#', '')}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
