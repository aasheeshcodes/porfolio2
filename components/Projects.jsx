'use client'
import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { data } from '../app/data'

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="reveal mb-14">
          <span className="text-xs font-display font-bold tracking-[3px] uppercase text-accent mb-3 block">
            What I've Built
          </span>
          <h2 className="font-display font-extrabold text-4xl lg:text-5xl text-ink leading-tight">
            Featured<br /><span className="text-accent">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.projects.map((p, i) => (
            <div
              key={p.title}
              className={`reveal reveal-delay-${Math.min(i + 1, 5)} group relative rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden ${
                p.highlight
                  ? 'bg-accent border-accent text-white col-span-1 md:col-span-2 lg:col-span-1'
                  : 'bg-card border-rule hover:border-accent/40'
              }`}
            >
              {/* Top accent bar for non-highlight */}
              {!p.highlight && (
                <div className="h-1 w-0 group-hover:w-full bg-accent transition-all duration-500 rounded-t-2xl" />
              )}

              <div className="p-6">
                {/* Icon area */}
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-5 font-display font-extrabold text-lg ${
                  p.highlight ? 'bg-white/20 text-white' : 'bg-accent/10 text-accent'
                }`}>
                  {p.title.charAt(0)}
                </div>

                <h3 className={`font-display font-bold text-lg mb-3 leading-snug ${
                  p.highlight ? 'text-white' : 'text-ink group-hover:text-accent transition-colors'
                }`}>
                  {p.title}
                </h3>

                <p className={`text-sm leading-relaxed mb-5 ${
                  p.highlight ? 'text-white/80' : 'text-muted'
                }`}>
                  {p.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {p.tags.map(t => (
                    <span
                      key={t}
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        p.highlight
                          ? 'bg-white/20 text-white'
                          : 'bg-paper border border-rule text-muted'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow */}
              <div className={`absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity ${
                p.highlight ? 'text-white' : 'text-accent'
              }`}>
                <ArrowUpRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
