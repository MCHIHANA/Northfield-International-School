import {
  Cpu,
  Microscope,
  ShieldCheck,
  Star,
  UsersRound,
} from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionIntro from '../ui/SectionIntro'

const iconMap = {
  teachers: UsersRound,
  labs: Microscope,
  safety: ShieldCheck,
  digital: Cpu,
  excellence: Star,
}

function WhyChooseUsSection({ items }) {
  return (
    <section className="section-gap">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Why Choose Us"
          title="Everything on campus is designed to help students do serious, confident work."
          description="From the quality of instruction to the safety of the environment, each element contributes to a premium educational experience parents can trust."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon]

            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="surface-card h-full p-6 text-left">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mist text-brand-navy">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7">{item.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection
