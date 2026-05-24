import { CheckCircle2 } from 'lucide-react'
import ButtonLink from '../ui/ButtonLink'
import Reveal from '../ui/Reveal'

function HeroSection({ accreditationLogos, heroHighlights, schoolName }) {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-brand-navy/8"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=80"
          alt="Modern international school campus"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,35,63,0.88)_0%,rgba(16,35,63,0.7)_42%,rgba(16,35,63,0.42)_100%)]" />
      </div>

      <div className="section-shell relative py-16 sm:py-20 lg:py-24">
        <div className="grid min-h-[calc(100svh-10rem)] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-white/90 backdrop-blur-sm">
              Globally Minded Education
            </span>
            <h1 className="mt-8 text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-[4.6rem]">
              Shaping Future Leaders Through{' '}
              <span className="font-serif font-semibold italic text-[#efe2c0]">
                Excellence
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              {schoolName} partners with families to deliver rigorous academics,
              pastoral care, and international opportunities that prepare
              students for top universities and meaningful lives.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="#admissions" variant="light">
                Apply for Admission
              </ButtonLink>
              <ButtonLink href="#academics" variant="secondaryLight">
                Explore Programs
              </ButtonLink>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {heroHighlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="rounded-3xl border border-white/12 bg-white/10 px-5 py-4 backdrop-blur-sm"
                >
                  <p className="text-2xl font-semibold text-white">{highlight.value}</p>
                  <p className="mt-2 text-sm leading-6 text-white/72">
                    {highlight.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:justify-self-end">
            <div className="surface-card max-w-lg overflow-hidden bg-white/92">
              <div className="border-b border-brand-navy/8 p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                  Admissions 2026
                </p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-[2rem]">
                  A calm, ambitious campus built for serious learning.
                </h2>
                <p className="mt-4 text-sm leading-7">
                  From expertly guided university counseling to small seminar
                  classes, every touchpoint is designed to help students thrive
                  with confidence.
                </p>
              </div>

              <div className="space-y-4 p-7 sm:p-8">
                {accreditationLogos.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-brand-navy/8 bg-[#fbfaf8] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-brand-green" />
                      <span className="text-sm font-medium text-brand-charcoal">
                        {item}
                      </span>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-slate">
                      Accredited
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
