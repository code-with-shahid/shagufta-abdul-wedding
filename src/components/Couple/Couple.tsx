import { couple } from '../../data/wedding'
import { FloralCorner, FloralDivider } from '../florals/Florals'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function ProfileCard({
  role,
  name,
  parents,
  delay,
}: {
  role: string
  name: string
  parents: string
  delay: number
}) {
  return (
    <Reveal delay={delay}>
      <article className="arch-card paper fine-border relative overflow-hidden px-8 pb-10 pt-16 text-center shadow-[var(--shadow-card)] sm:px-12">
        <FloralCorner className="absolute left-0 top-0 h-24 w-24 opacity-90" />
        <FloralCorner className="absolute right-0 top-0 h-24 w-24 opacity-90" flip />
        <p className="relative z-10 font-body text-xs uppercase tracking-[0.28em] text-muted">{role}</p>
        <h3 className="relative z-10 mt-5 font-script text-4xl text-navy sm:text-5xl">{name}</h3>
        <FloralDivider className="relative z-10 my-5" />
        <p className="relative z-10 font-display text-lg text-navy/80">{parents}</p>
      </article>
    </Reveal>
  )
}

export function Couple() {
  return (
    <section id="story" className="section-shell bg-white px-4 py-20">
      <Reveal>
        <SectionHeading
          eyebrow="With love and gratitude"
          title="Introducing the Couple"
          subtitle="Two families, one beautiful beginning."
        />
      </Reveal>
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <ProfileCard role="The Bride" name={couple.bride.name} parents={couple.bride.parents} delay={0.05} />
        <ProfileCard role="The Groom" name={couple.groom.name} parents={couple.groom.parents} delay={0.15} />
      </div>
    </section>
  )
}
