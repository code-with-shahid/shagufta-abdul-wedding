import { motion } from 'framer-motion'
import { useCountdown } from '../../hooks/useCountdown'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const labels = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
] as const

export function Countdown() {
  const parts = useCountdown()
  const reduced = usePrefersReducedMotion()

  return (
    <section className="section-shell bg-gradient-to-b from-mist to-powder px-4 py-20">
      <Reveal>
        <SectionHeading title="Counting Down to Our Special Day" />
        {parts.complete ? (
          <p className="text-center font-display text-3xl text-navy sm:text-4xl">
            Alhamdulillah – The celebration has begun!
          </p>
        ) : (
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {labels.map((item, index) => (
              <motion.div
                key={item.key}
                className="paper fine-border rounded-3xl px-3 py-6 text-center shadow-[var(--shadow-soft)]"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <p className="font-display text-4xl text-navy sm:text-5xl">
                  {String(parts[item.key]).padStart(2, '0')}
                </p>
                <p className="mt-2 font-body text-[11px] uppercase tracking-[0.22em] text-muted">{item.label}</p>
              </motion.div>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  )
}
