import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import ButtonLink from '../ui/ButtonLink'

function Navbar({ links, schoolName }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-brand-navy/8 bg-brand-cream/88 backdrop-blur-xl">
      <div className="section-shell">
        <div className="flex h-20 items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy text-sm font-bold tracking-[0.28em] text-white shadow-soft">
              NIS
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                International School
              </p>
              <p className="mt-1 text-sm font-semibold text-brand-navy">{schoolName}</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-charcoal transition hover:text-brand-navy"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="#admissions" className="px-5 py-2.5" icon={false}>
              Apply Now
            </ButtonLink>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-navy/10 bg-white/90 text-brand-navy shadow-soft lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-brand-navy/8 bg-brand-cream/95 lg:hidden"
          >
            <div className="section-shell py-6">
              <div className="surface-card space-y-3 p-4">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-brand-charcoal transition hover:bg-brand-mist/65 hover:text-brand-navy"
                  >
                    {link.label}
                  </a>
                ))}
                <ButtonLink href="#admissions" icon={false} className="mt-2 w-full" variant="primary">
                  Apply Now
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
