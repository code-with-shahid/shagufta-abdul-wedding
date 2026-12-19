import { FloralDivider } from '../florals/Florals'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  subtitle?: string
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow ? (
        <p className="mb-3 font-body text-xs uppercase tracking-[0.28em] text-muted">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-4xl text-navy sm:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-3 font-body text-sm leading-7 text-navy/70 sm:text-base">{subtitle}</p> : null}
      <FloralDivider className="mt-5" />
    </div>
  )
}
