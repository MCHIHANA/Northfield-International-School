import { Atom, BookOpenText, Dumbbell, GraduationCap } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionIntro from '../ui/SectionIntro'

const iconMap = {
  primary: GraduationCap,
  secondary: BookOpenText,
  stem: Atom,
  arts: Dumbbell,
}

function ProgramsSection({ programs }) {
  return (
    <section id="academics" className="section-gap bg-white/55">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Academic Programs"
          title="Designed for intellectual depth, personal growth, and future readiness."
          description="A carefully sequenced curriculum balances strong foundations, advanced subject choice, and meaningful co-curricular development across every stage of learning."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {programs.map((program, index) => {
            const Icon = iconMap[program.icon]

            return (
              <Reveal key={program.title} delay={index * 0.08}>
                <article className="surface-card h-full p-7 transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-8">
                  <div className="flex items-start justify-between gap-5">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-brand-blue/20 bg-brand-mist/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-slate">
                      {program.stage}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold text-brand-navy">
                    {program.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 sm:text-base">
                    {program.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {program.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full bg-[#f7f5f0] px-3 py-2 text-xs font-medium text-brand-charcoal"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProgramsSection
