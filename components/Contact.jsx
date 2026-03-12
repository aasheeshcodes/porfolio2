'use client'
import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react'
import { data } from '../app/data'

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus]   = useState('')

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
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    // Opens default mail client with pre-filled data
    const mailto = `mailto:${data.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Enquiry')}&body=${encodeURIComponent(`Hi Ashish,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)}`
    window.location.href = mailto
    setStatus('Opening your email client...')
    setTimeout(() => setStatus(''), 3000)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-sidebar text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-accent/40 to-transparent" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">

        {/* Heading */}
        <div className="text-center mb-14 reveal">
          <span className="text-xs font-display font-bold tracking-[3px] uppercase text-accent mb-3 block">
            Let's Talk
          </span>
          <h2 className="font-display font-extrabold text-4xl lg:text-5xl leading-tight mb-4">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-white/60 max-w-md mx-auto text-sm leading-relaxed">
            Have a project in mind or want to discuss an opportunity? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left — info */}
          <div className="space-y-8 reveal reveal-delay-1">
            <div>
              <h3 className="font-display font-bold text-xl mb-6">Contact Details</h3>
              <div className="space-y-4">
                {[
                  { Icon: Mail,    label: 'Email',    val: data.email,    href: `mailto:${data.email}` },
                  { Icon: Phone,   label: 'Phone',    val: data.phone,    href: `tel:${data.phone.replace(/\s/g,'')}` },
                  { Icon: MapPin,  label: 'Location', val: data.location, href: null },
                ].map(({ Icon, label, val, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-accent/10 border border-accent/20 rounded-lg flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-accent" />
                    </div>
                    <div>
                      <div className="text-xs text-white/40 font-medium mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="text-sm text-white hover:text-accent transition-colors">{val}</a>
                      ) : (
                        <span className="text-sm text-white">{val}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="font-display font-bold text-xl mb-4">Education</h3>
              <div className="space-y-4">
                {data.education.map(e => (
                  <div key={e.degree} className="border-l-2 border-accent/30 pl-4">
                    <div className="font-semibold text-sm text-white">{e.degree}</div>
                    <div className="text-xs text-white/50 mt-0.5">{e.institute}, {e.location}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links placeholder */}
            <div>
              <h3 className="font-display font-bold text-xl mb-4">Find Me Online</h3>
              <div className="flex gap-3">
                {[
                  { Icon: Github,   label: 'GitHub',   href: '#' },
                  { Icon: Linkedin, label: 'LinkedIn',  href: '#' },
                  { Icon: Mail,     label: 'Email',    href: `mailto:${data.email}` },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center text-white/50 hover:text-accent hover:border-accent/40 transition-all hover:bg-accent/5"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal reveal-delay-2">
            <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-white/50 mb-1.5 block">Your Name</label>
                  <input
                    type="text" name="name" value={form.name} onChange={handleChange}
                    placeholder="John Doe" required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-white/50 mb-1.5 block">Email Address</label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="john@example.com" required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-white/50 mb-1.5 block">Subject</label>
                <input
                  type="text" name="subject" value={form.subject} onChange={handleChange}
                  placeholder="Project Inquiry"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-white/50 mb-1.5 block">Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  placeholder="Tell me about your project..." required rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-accent text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-accent-light transition-all hover:shadow-lg hover:shadow-accent/20"
              >
                Send Message <Send size={15} />
              </button>
              {status && <p className="text-center text-sm text-accent/80">{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
