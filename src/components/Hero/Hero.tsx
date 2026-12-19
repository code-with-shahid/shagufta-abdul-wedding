import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { couple, greeting } from '../../data/wedding'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { FloralCorner, PhotoHydrangea, WhiteRose } from '../florals/Florals'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 60])
  const floralY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -40])

  return (
    <section
      id="home"
      ref={ref}
      className="section-shell relative overflow-hidden bg-gradient-to-b from-powder via-mist to-white px-4 pb-28 pt-32 sm:pb-28 sm:pt-32"
    >
      <div className="islamic-pattern absolute inset-0 opacity-40" />
      <motion.div style={{ y: floralY }} className="pointer-events-none absolute inset-0">
        <FloralCorner className="absolute left-0 top-16 h-24 w-24 sm:h-56 sm:w-56" />
        <FloralCorner className="absolute right-0 top-16 h-24 w-24 sm:h-56 sm:w-56" flip />
        <PhotoHydrangea className="absolute -left-10 -bottom-6 h-32 w-32 opacity-90 sm:h-44 sm:w-44" />
        <PhotoHydrangea className="absolute -right-10 -bottom-6 h-32 w-32 opacity-90 sm:h-44 sm:w-44" />
        <WhiteRose className="float-soft absolute bottom-8 left-6 hidden h-12 w-12 sm:block sm:h-16 sm:w-16" />
        <WhiteRose className="float-soft absolute bottom-8 right-6 hidden h-12 w-12 sm:block sm:h-16 sm:w-16" />
      </motion.div>

      <motion.div style={{ y }} className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="relative z-10 px-10 font-arabic text-2xl text-navy sm:px-0 sm:text-3xl" dir="rtl" lang="ar">
          {greeting.arabic}
        </p>
        <p className="mt-6 font-body text-xs uppercase tracking-[0.28em] text-muted">
          A Celebration of Love & Togetherness
        </p>
        <h2 className="mt-6 font-script text-5xl leading-none text-navy sm:text-7xl">{couple.bride.name}</h2>
        <p className="my-3 font-display text-3xl text-muted">&</p>
        <h2 className="font-script text-5xl leading-none text-navy sm:text-7xl">{couple.groom.name}</h2>
        <p className="relative z-10 mx-auto mt-8 max-w-xl px-8 font-display text-xl italic leading-8 text-navy/80 sm:text-2xl">
          “Two hearts, one beautiful journey, written by Allah.”
        </p>
      </motion.div>
    </section>
  )
}
