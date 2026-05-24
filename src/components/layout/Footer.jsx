import {
  BriefcaseBusiness,
  Globe2,
  Image,
  Play,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import Reveal from '../ui/Reveal'

const iconMap = {
  facebook: Globe2,
  instagram: Image,
  linkedin: BriefcaseBusiness,
  youtube: Play,
}

function Footer({ quickLinks, schoolInfo, socialLinks }) {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <footer
      id="contact"
      className="border-t border-brand-navy/8 bg-[#f0eee8] pb-10 pt-16 sm:pt-20"
    >
      <div className="section-shell">
        <Reveal className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy text-sm font-bold tracking-[0.28em] text-white">
                NIS
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                  Private Secondary School
                </p>
                <h3 className="mt-1 text-lg font-semibold text-brand-navy">
                  {schoolInfo.name}
                </h3>
              </div>
            </div>
            <p className="max-w-md text-sm leading-7">
              A globally minded academic community committed to scholarship,
              character, and purposeful leadership.
            </p>
            <div className="space-y-2 text-sm text-brand-slate">
              <p>{schoolInfo.address}</p>
              <p>{schoolInfo.phone}</p>
              <p>{schoolInfo.email}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-navy">
              Quick Navigation
            </h3>
            <div className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-brand-slate transition hover:text-brand-navy"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-navy">
              Community
            </h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon]

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-navy/10 bg-white/85 text-brand-navy transition hover:-translate-y-0.5 hover:border-brand-navy/20"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-navy">
              Newsletter
            </h3>
            <p className="mt-5 text-sm leading-7">
              Receive admissions dates, campus events, and academic updates.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Email address"
                className="w-full rounded-2xl border border-brand-navy/10 bg-white/90 px-4 py-3 text-sm text-brand-charcoal outline-none transition focus:border-brand-blue/60"
              />
              <button type="submit" className="button-primary w-full">
                <span>{isSubmitted ? 'Subscribed' : 'Join the Newsletter'}</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-brand-navy/8 pt-6 text-sm text-brand-slate">
          <p>
            Copyright {new Date().getFullYear()} {schoolInfo.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
