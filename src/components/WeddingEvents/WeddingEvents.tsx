import { CalendarDays, Clock3, MapPin } from 'lucide-react'
import { events } from '../../data/wedding'
import { FloralCorner } from '../florals/Florals'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function WeddingEvents() {
  return (
    <section id="programme" className="section-shell bg-white px-4 py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Save these evenings"
          title="Wedding Programme"
          subtitle="We would be honoured by your presence and duas."
        />
      </Reveal>
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        {events.map((event, index) => (
          <Reveal key={event.id} delay={index * 0.1}>
            <article className="arch-card paper fine-border relative overflow-hidden px-8 pb-10 pt-16 shadow-[var(--shadow-card)] sm:px-10">
              <FloralCorner className="absolute left-0 top-0 h-20 w-20 opacity-90 sm:h-24 sm:w-24" />
              <FloralCorner className="absolute right-0 top-0 h-20 w-20 opacity-90 sm:h-24 sm:w-24" flip />
              <p className="relative z-10 text-center font-body text-xs uppercase tracking-[0.26em] text-muted">Celebration</p>
              <h3 className="relative z-10 mt-3 text-center font-display text-3xl text-navy sm:text-4xl">{event.title}</h3>

              <dl className="relative z-10 mt-8 space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <CalendarDays className="mt-0.5 shrink-0 text-muted" size={18} aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Date</dt>
                    <dd className="font-display text-lg text-navy">{event.dateLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 shrink-0 text-muted" size={18} aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Time</dt>
                    <dd className="font-display text-lg text-navy">{event.timeLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 shrink-0 text-muted" size={18} aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Venue</dt>
                    <dd className="font-display text-lg text-navy">{event.venue}</dd>
                    {'venueDetail' in event && event.venueDetail ? (
                      <dd className="font-display text-base text-navy/80">{event.venueDetail}</dd>
                    ) : null}
                    <dd className="mt-1 font-body text-sm leading-6 text-navy/75">
                      {event.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
