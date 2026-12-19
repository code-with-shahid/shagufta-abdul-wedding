import { couple } from '../../data/wedding'
import { FloralCorner, FloralDivider, PhotoHydrangea } from '../florals/Florals'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-powder px-4 pb-28 pt-16 text-center">
      <FloralCorner className="absolute left-0 top-0 h-28 w-28" />
      <FloralCorner className="absolute right-0 top-0 h-28 w-28" flip />
      <PhotoHydrangea className="absolute -bottom-6 left-2 h-28 w-28 opacity-90 sm:h-36 sm:w-36" />
      <PhotoHydrangea className="absolute -bottom-6 right-2 h-28 w-28 opacity-90 sm:h-36 sm:w-36" />
      <p className="relative z-10 font-display text-xl italic text-navy/80">
        With the blessings of Allah and our families.
      </p>
      <FloralDivider className="relative z-10 my-5" />
      <p className="relative z-10 font-script text-4xl text-navy sm:text-5xl">
        {couple.bride.name} & {couple.groom.name}
      </p>
      <p className="relative z-10 mt-5 font-display text-lg text-navy/80">
        JazakAllah Khair for being part of our happiness.
      </p>
    </footer>
  )
}
