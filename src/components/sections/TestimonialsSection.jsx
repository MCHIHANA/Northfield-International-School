import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useState } from 'react'
import Reveal from '../ui/Reveal'
import SectionIntro from '../ui/SectionIntro'

function TestimonialsSection({ testimonials }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeTestimonial = testimonials[activeIndex]

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1,
    )
  }

  const goToNext = () => {
    setActiveIndex((current) =>
      current === testimonials.length - 1 ? 0 : current + 1,
    )
  }

  return (
    <section className="section-gap">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionIntro
              eyebrow="Testimonials"
              title="Families speak about trust, growth, and meaningful outcomes."
              description="The strongest endorsement comes from parents and students who have experienced the balance of care, structure, and high expectations firsthand."
            />

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous testimonial"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-navy/10 bg-white text-brand-navy shadow-soft transition hover:-translate-y-0.5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next testimonial"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-navy/10 bg-white text-brand-navy shadow-soft transition hover:-translate-y-0.5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 flex gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  aria-label={`Go to testimonial ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition ${
                    index === activeIndex
                      ? 'w-10 bg-brand-navy'
                      : 'w-2.5 bg-brand-navy/18'
                  }`}
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="surface-card min-h-[25rem] overflow-hidden p-7 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeTestimonial.name}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy text-white">
                      <Quote className="h-6 w-6" />
                    </div>
                    <p className="mt-8 text-xl leading-9 text-brand-charcoal sm:text-[1.65rem] sm:leading-10">
                      {activeTestimonial.quote}
                    </p>
                  </div>

                  <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
                    <div>
                      <p className="text-lg font-semibold text-brand-navy">
                        {activeTestimonial.name}
                      </p>
                      <p className="mt-1 text-sm text-brand-slate">
                        {activeTestimonial.role}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-brand-blue/18 bg-brand-mist/60 px-4 py-3 text-right">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                        Outcome
                      </p>
                      <p className="mt-2 text-sm font-medium text-brand-charcoal">
                        {activeTestimonial.outcome}
                      </p>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
