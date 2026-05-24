import { CalendarRange, CircleCheckBig, MapPinned } from 'lucide-react'
import ButtonLink from '../ui/ButtonLink'
import Reveal from '../ui/Reveal'

function AdmissionsSection({ highlights }) {
  return (
    <section id="admissions" className="section-gap pt-8 sm:pt-10">
      <div className="section-shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-brand-navy px-6 py-8 text-white shadow-card sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1800&q=80"
                alt="Students walking through campus"
                className="h-full w-full object-cover opacity-16"
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(16,35,63,0.94),rgba(16,35,63,0.86))]" />
            </div>

            <div className="relative grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-white/90">
                  Admissions Open for 2026
                </span>
                <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[3rem]">
                  Begin your child’s next chapter with clarity, confidence, and
                  expert guidance.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/78">
                  Schedule a private tour, meet our admissions team, and explore
                  the pathways that align with your child’s ambitions and
                  strengths.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <ButtonLink href="#contact" variant="light">
                    Apply for Admission
                  </ButtonLink>
                  <ButtonLink href="#gallery" variant="secondaryLight">
                    Explore Campus
                  </ButtonLink>
                </div>
              </div>

              <div className="grid gap-4">
                {highlights.map((item, index) => {
                  const Icon =
                    index === 0
                      ? CalendarRange
                      : index === 1
                        ? MapPinned
                        : CircleCheckBig

                  return (
                    <div
                      key={item.title}
                      className="rounded-[26px] border border-white/10 bg-white/8 p-5 backdrop-blur-sm"
                    >
                      <div className="flex items-start gap-4">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#efe2c0]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/78">
                            {item.title}
                          </p>
                          <p className="mt-2 text-sm leading-7 text-white/70">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AdmissionsSection
