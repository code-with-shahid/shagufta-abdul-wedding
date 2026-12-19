import { greeting, quranVerse } from '../../data/wedding'
import { FloralCorner } from '../florals/Florals'
import { Reveal } from '../ui/Reveal'

export function QuranicVerse() {
  return (
    <section className="section-shell bg-gradient-to-b from-powder to-mist px-4 py-20">
      <Reveal>
        <div className="paper fine-border relative mx-auto max-w-3xl overflow-hidden rounded-[32px] px-8 py-14 text-center shadow-[var(--shadow-card)] sm:px-16">
          <FloralCorner className="absolute left-0 top-0 h-24 w-24" />
          <FloralCorner className="absolute right-0 top-0 h-24 w-24" flip />
          <p className="relative z-10 font-arabic text-2xl leading-relaxed text-navy sm:text-3xl" dir="rtl" lang="ar">
            {greeting.arabic}
          </p>
          <p className="relative z-10 mt-8 font-arabic text-xl leading-10 text-navy sm:text-2xl sm:leading-[2.6rem]" dir="rtl" lang="ar">
            {quranVerse.arabic}
          </p>
          <p className="relative z-10 mx-auto mt-8 max-w-2xl font-display text-xl italic leading-8 text-navy/85 sm:text-2xl">
            “{quranVerse.english}”
          </p>
          <p className="relative z-10 mt-5 font-body text-xs uppercase tracking-[0.22em] text-muted">
            {quranVerse.surah} · {quranVerse.reference}
          </p>
        </div>
      </Reveal>
    </section>
  )
}
