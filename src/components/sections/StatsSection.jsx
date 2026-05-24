import { animate, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Reveal from '../ui/Reveal'

function StatNumber({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) {
      return undefined
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.2, 0.9, 0.2, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    })

    return () => controls.stop()
  }, [isInView, value])

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}

function StatsSection({ stats }) {
  return (
    <section className="section-gap bg-brand-navy text-white">
      <div className="section-shell">
        <Reveal className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className="space-y-4">
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-white/85">
              By the Numbers
            </span>
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Measured excellence with a distinctly human approach.
            </h2>
            <p className="max-w-xl text-base leading-8 text-white/72">
              Families choose Northfield for the balance of academic outcomes,
              strong pastoral care, and a campus culture that feels calm,
              ambitious, and deeply supportive.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="rounded-[28px] border border-white/10 bg-white/6 p-6 backdrop-blur-sm"
              >
                <p className="text-4xl font-semibold tracking-tight text-[#efe2c0] sm:text-5xl">
                  <StatNumber
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-white">
                  {stat.label}
                </p>
                <p className="mt-2 text-sm leading-7 text-white/68">
                  {stat.description}
                </p>
              </motion.article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default StatsSection
