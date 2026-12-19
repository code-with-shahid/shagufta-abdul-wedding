import { AnimatePresence, motion } from 'framer-motion'
import { couple, greeting } from '../../data/wedding'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { FloralCorner, LeafSpray, PhotoHydrangea, WhiteRose } from '../florals/Florals'

type InvitationOpeningProps = {
  open: boolean
  onOpen: () => void
}

export function InvitationOpening({ open, onOpen }: InvitationOpeningProps) {
  const reduced = usePrefersReducedMotion()

  return (
    <AnimatePresence>
      {!open ? (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden bg-powder"
          initial={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="islamic-pattern absolute inset-0 opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-powder to-sky/70" />

          <FloralCorner className="absolute left-0 top-0 h-28 w-28 sm:h-64 sm:w-64" />
          <FloralCorner className="absolute right-0 top-0 h-28 w-28 sm:h-64 sm:w-64" flip />
          <PhotoHydrangea className="float-soft absolute -bottom-8 -left-10 h-40 w-40 sm:h-56 sm:w-56" />
          <PhotoHydrangea className="float-soft absolute -bottom-10 -right-10 h-40 w-40 sm:h-56 sm:w-56" />
          <WhiteRose className="absolute bottom-16 left-8 h-14 w-14 sm:bottom-20 sm:left-16 sm:h-20 sm:w-20" />
          <WhiteRose className="absolute bottom-16 right-8 h-14 w-14 sm:bottom-20 sm:right-16 sm:h-20 sm:w-20" />
          <LeafSpray className="absolute bottom-0 left-20 hidden h-32 w-20 sm:block" />
          <LeafSpray className="absolute bottom-0 right-20 hidden h-32 w-20 sm:block" />

          <div className="relative z-10 flex min-h-dvh items-center justify-center px-4 py-8">
            <motion.article
              className="arch-card paper fine-border relative w-full max-w-[23.5rem] px-6 pb-8 pt-14 text-center shadow-[var(--shadow-card)] sm:max-w-lg sm:px-12 sm:pb-12 sm:pt-16"
              initial={reduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-arabic text-2xl leading-relaxed text-navy sm:text-3xl" dir="rtl" lang="ar">
                {greeting.arabic}
              </p>
              <p className="mt-2 font-display text-sm italic tracking-wide text-muted">
                {greeting.transliteration}
              </p>

              <p className="mt-6 font-display text-base text-navy/80 sm:text-lg">Together with their families</p>

              <h1 className="mt-5 font-script text-[2.6rem] leading-none text-navy sm:text-5xl">
                {couple.bride.name}
              </h1>
              <p className="my-2 font-display text-2xl text-muted">&</p>
              <h1 className="font-script text-[2.6rem] leading-none text-navy sm:text-5xl">
                {couple.groom.name}
              </h1>

              <p className="mx-auto mt-6 max-w-xs font-display text-base leading-7 text-navy/80 sm:text-lg">
                Request the pleasure of your presence at their wedding celebrations.
              </p>

              <motion.button
                type="button"
                onClick={onOpen}
                className="mt-8 inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full bg-navy px-6 py-3 font-body text-[11px] font-medium uppercase tracking-[0.2em] text-white shadow-lg transition hover:bg-navy/90 sm:px-8 sm:text-xs sm:tracking-[0.24em]"
                whileHover={reduced ? undefined : { scale: 1.03 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                aria-label="Open invitation"
              >
                Open Invitation
              </motion.button>
            </motion.article>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
