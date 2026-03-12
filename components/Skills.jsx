'use client'
import { useEffect, useRef } from 'react'
import { data } from '../app/data'

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="reveal mb-14">
          <span className="text-xs font-display font-bold tracking-[3px] uppercase text-accent mb-3 block">
            What I Work With
          </span>
          <h2 className="font-display font-extrabold text-4xl lg:text-5xl text-ink leading-tight">
            Skills &<br /><span className="text-accent">Technologies</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Skill bars */}
          <div>
            <h3 className="font-display font-bold text-sm tracking-widest uppercase text-muted mb-8 reveal">
              Proficiency
            </h3>
            <div className="space-y-5">
              {data.skills.map((s, i) => (
                <div key={s.name} className={`reveal reveal-delay-${Math.min(i + 1, 5)}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-ink">{s.name}</span>
                    <span className="text-xs font-bold text-accent">{s.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-rule rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full origin-left"
                      style={{
                        width: `${s.pct}%`,
                        transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side: tech table + tools */}
          <div className="space-y-10">
            {/* Tech skills table */}
            <div className="reveal">
              <h3 className="font-display font-bold text-sm tracking-widest uppercase text-muted mb-4">
                Technical Stack
              </h3>
              <div className="rounded-xl border border-rule overflow-hidden">
                {data.techSkills.map((row, i) => (
                  <div
                    key={row.cat}
                    className={`flex gap-4 px-4 py-3 text-sm ${
                      i % 2 === 0 ? 'bg-card' : 'bg-paper'
                    } ${i < data.techSkills.length - 1 ? 'border-b border-rule' : ''}`}
                  >
                    <span className="font-semibold text-ink min-w-[120px] shrink-0">{row.cat}</span>
                    <span className="text-muted leading-relaxed">{row.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools tags */}
            <div className="reveal reveal-delay-2">
              <h3 className="font-display font-bold text-sm tracking-widest uppercase text-muted mb-4">
                Tools & Platforms
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.tools.map(t => (
                  <span
                    key={t}
                    className="text-sm px-3 py-1.5 border border-rule rounded-md text-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all cursor-default"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
