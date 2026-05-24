import { Globe2, HeartHandshake, Landmark, Sparkles } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionIntro from '../ui/SectionIntro'

const valueIcons = [Globe2, HeartHandshake, Landmark]

function AboutSection({ aboutCards, schoolInfo }) {
  return (
    <section id="about" className="section-gap">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <Reveal>
            <SectionIntro
              eyebrow="About the School"
              title="A refined learning environment rooted in scholarship, character, and global perspective."
              description={`${schoolInfo.name} began as a small college-preparatory academy and has grown into a respected international school known for academic rigor, individualized guidance, and a values-led culture.`}
            />

            <div className="mt-8 grid gap-5">
              <div className="surface-card p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Mission
                </p>
                <p className="mt-3 text-sm leading-7 sm:text-base">
                  To cultivate curious, disciplined, and compassionate young
                  people through exceptional teaching, purposeful mentorship,
                  and a truly international outlook.
                </p>
              </div>

              <div className="surface-card p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Vision
                </p>
                <p className="mt-3 text-sm leading-7 sm:text-base">
                  To be a leading private school where students graduate ready
                  for distinguished universities, thoughtful leadership, and
                  lifelong contribution.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {['Integrity', 'Scholarship', 'Belonging'].map((value, index) => {
                  const Icon = valueIcons[index]

                  return (
                    <div
                      key={value}
                      className="rounded-3xl border border-brand-navy/8 bg-white/70 p-5 shadow-soft"
                    >
                      <Icon className="h-5 w-5 text-brand-green" />
                      <p className="mt-4 text-sm font-semibold text-brand-navy">
                        {value}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-5 sm:grid-cols-2">
              {aboutCards.map((card, index) => (
                <article
                  key={card.title}
                  className={`surface-card overflow-hidden ${
                    index === 0 ? 'sm:row-span-2' : ''
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.alt}
                    className={`w-full object-cover ${
                      index === 0 ? 'h-full min-h-[23rem]' : 'h-56'
                    }`}
                    loading="lazy"
                  />
                  <div className="space-y-3 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                      {card.label}
                    </p>
                    <h3 className="text-xl font-semibold text-brand-navy">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-7">{card.description}</p>
                  </div>
                </article>
              ))}

              <div className="surface-card flex flex-col justify-between gap-6 p-6 sm:p-7">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <blockquote className="text-2xl font-medium leading-tight text-brand-navy sm:text-[1.85rem]">
                  "Students are challenged to aim high and supported to grow
                  with confidence."
                </blockquote>
                <div className="flex items-center gap-3 text-sm text-brand-slate">
                  <Landmark className="h-4 w-4 text-brand-gold" />
                  <span>Campus culture shaped by scholarship and care</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
