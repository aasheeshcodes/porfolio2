'use client'
import { useEffect, useRef } from 'react'
import { ArrowDown, Mail, Phone, MapPin } from 'lucide-react'
import { data } from '../app/data'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    setTimeout(() => el.classList.add('visible'), 100)
  }, [])

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background geometric shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-accent/4 blur-3xl" />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#0d0d0d 1px, transparent 1px), linear-gradient(90deg, #0d0d0d 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Diagonal accent stripe */}
        <div
          className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03]"
          style={{
            background: 'repeating-linear-gradient(-45deg, #c8440c, #c8440c 1px, transparent 1px, transparent 16px)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — text */}
          <div ref={ref} className="reveal">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent text-xs font-medium px-3 py-1.5 rounded-full mb-8 reveal-delay-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Available for new projects
            </div>

            {/* Name */}
            <h1 className="font-display font-extrabold text-5xl lg:text-7xl text-ink leading-[0.95] tracking-tight mb-6 reveal-delay-2">
              Ashish<br />
              <span className="text-accent">Agrawal</span>
            </h1>

            {/* Title */}
            <p className="font-display text-xl lg:text-2xl font-semibold text-muted mb-4 reveal-delay-2">
              Full-Stack Web Developer
            </p>

            {/* Summary */}
            <p className="text-base text-muted/90 leading-relaxed max-w-lg mb-8 reveal-delay-3">
              {data.summary}
            </p>

            {/* Stats row */}
            <div className="flex gap-8 mb-10 reveal-delay-3">
              {[
                { val: '10+', label: 'Years Experience' },
                { val: '90+', label: 'PageSpeed Score' },
                { val: '4',   label: 'Companies' },
              ].map(s => (
                <div key={s.label}>
                  <div className="font-display font-extrabold text-3xl text-accent">{s.val}</div>
                  <div className="text-xs text-muted font-medium mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10 reveal-delay-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-accent text-white font-medium px-6 py-3 rounded-md hover:bg-accent-light transition-all hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5"
              >
                Get In Touch
                <ArrowDown size={16} className="rotate-[-90deg]" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-rule text-ink font-medium px-6 py-3 rounded-md hover:border-accent hover:text-accent transition-colors"
              >
                View Projects
              </a>
            </div>

            {/* Contact micro-info */}
            <div className="flex flex-wrap gap-5 text-sm text-muted reveal-delay-5">
              <a href="mailto:ashish.htmlcoder@gmail.com" className="flex items-center gap-1.5 hover:text-accent transition-colors">
                <Mail size={14} /> ashish.htmlcoder@gmail.com
              </a>
              <span className="flex items-center gap-1.5">
                <Phone size={14} /> +91 9667 001 596
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={14} /> Gurugram, HR
              </span>
            </div>
          </div>

          {/* Right — decorative card */}
          <div className="hidden lg:block relative reveal reveal-delay-2">
            <div className="relative">
              {/* Main card */}
              <div className="bg-sidebar rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Glow */}
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-accent/10 blur-2xl" />

                {/* Monogram */}
                <div className="w-20 h-20 bg-accent rounded-xl flex items-center justify-center font-display font-extrabold text-3xl text-white mb-6">
                  AA
                </div>

                <div className="font-display font-bold text-2xl mb-1">Ashish Agrawal</div>
                <div className="text-accent text-sm font-medium mb-6">Full-Stack Web Developer</div>

                {/* Skill bars preview */}
                <div className="space-y-3">
                  {data.skills.slice(0, 5).map(s => (
                    <div key={s.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white/70">{s.name}</span>
                        <span className="text-accent font-semibold">{s.pct}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
                          style={{ width: `${s.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 bg-paper border border-rule rounded-xl px-4 py-3 shadow-xl">
                <div className="text-xs text-muted font-medium">PageSpeed Score</div>
                <div className="font-display font-extrabold text-2xl text-accent">90+</div>
              </div>

              {/* Floating tools */}
              <div className="absolute -top-5 -right-5 bg-paper border border-rule rounded-xl px-4 py-3 shadow-xl">
                <div className="text-xs text-muted font-medium mb-1.5">Top Skills</div>
                <div className="flex gap-1.5 flex-wrap max-w-[140px]">
                  {['WordPress', 'MySQL', 'Git', 'React'].map(t => (
                    <span key={t} className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted/50 animate-bounce">
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} />
      </div>
    </section>
  )
}
