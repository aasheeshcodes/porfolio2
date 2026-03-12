'use client'
import { useEffect, useRef } from 'react'
import { MapPin, Calendar } from 'lucide-react'
import { data } from '../app/data'

export default function Experience() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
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
    <section id="experience" ref={sectionRef} className="py-24 bg-sidebar text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-accent/4 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">

        {/* Heading */}
        <div className="reveal mb-14">
          <span className="text-xs font-display font-bold tracking-[3px] uppercase text-accent mb-3 block">
            Career Journey
          </span>
          <h2 className="font-display font-extrabold text-4xl lg:text-5xl leading-tight">
            Work<br /><span className="text-accent">Experience</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3.5 top-0 bottom-0 w-px bg-white/10 hidden md:block" />

          <div className="space-y-12">
            {data.experience.map((job, i) => (
              <div key={job.company} className={`reveal reveal-delay-${Math.min(i + 1, 5)} md:pl-14 relative`}>
                {/* Timeline dot */}
                <div className={`absolute left-0 top-1.5 w-7 h-7 rounded-full border-2 flex items-center justify-center hidden md:flex ${
                  job.current ? 'bg-accent border-accent' : 'bg-sidebar border-white/20'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${job.current ? 'bg-white' : 'bg-white/40'}`} />
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 hover:border-accent/30 transition-all group">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display font-bold text-xl text-white group-hover:text-accent transition-colors">
                          {job.title}
                        </h3>
                        {job.current && (
                          <span className="text-xs bg-accent/20 text-accent border border-accent/30 px-2 py-0.5 rounded-full font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-accent font-semibold text-sm">{job.company}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 text-xs text-white/50">
                      <span className="flex items-center gap-1"><Calendar size={12} />{job.period}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2">
                    {job.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-2.5 text-sm text-white/65 leading-relaxed">
                        <span className="text-accent mt-0.5 shrink-0 text-base leading-snug">›</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
