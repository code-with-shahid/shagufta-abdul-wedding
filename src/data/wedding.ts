export const couple = {
  bride: {
    name: 'Shagufta Afreen',
    parents: 'D/o Mrs. & Mr. Bazlur Rahman',
  },
  groom: {
    name: 'Abdul Kaif',
    parents: 'S/o Late. Abdul Kalam',
  },
} as const

export const greeting = {
  arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  transliteration: 'Bismillah ir-Rahman ir-Rahim.',
} as const

export const quranVerse = {
  arabic:
    'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
  english:
    'And among His Signs is that He created for you spouses from among yourselves so that you may find comfort in them. And He has placed between you affection and mercy.',
  reference: 'Quran 30:21',
  surah: 'Surah Ar-Rum',
} as const

/** Barat begins at 08:00 PM on 21 January 2027 in Asia/Kolkata (UTC+05:30). */
export const countdownTargetIso = '2027-01-21T20:00:00+05:30'

export const events = [
  {
    id: 'barat',
    title: 'Barat',
    dateLabel: 'Thursday, 21 January 2027',
    timeLabel: '08:00 PM',
    venue: 'Fateh Hall',
    addressLines: ['30A Benia Pukur Lane,', 'Entally, Kolkata – 700014.'],
  },
  {
    id: 'walima',
    title: 'Dawat-E-Walima',
    dateLabel: 'Tuesday, 26 January 2027',
    timeLabel: '08:00 PM',
    venue: 'Sogra Court',
    venueDetail: 'Firdausa A/C Marriage Hall',
    addressLines: ['B-176/2, Bichali Ghat Road,', 'Garden Reach, Kolkata – 700024.'],
  },
] as const

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'programme', label: 'Programme' },
  { id: 'rsvp', label: 'RSVP' },
] as const

export const scratchMessage =
  'Your presence and blessings will make our special day even more memorable. We look forward to celebrating this beautiful occasion with you.'

export const siteMeta = {
  title: 'Shagufta Afreen & Abdul Kaif | Wedding Invitation',
  description:
    'Join us in celebrating the wedding of Shagufta Afreen and Abdul Kaif. Explore their wedding invitation, Barat and Dawat-E-Walima celebrations, and share your blessings.',
} as const
