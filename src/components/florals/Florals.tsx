import { assetUrl } from '../../lib/assets'

type FloralProps = {
  className?: string
}

export function HydrangeaCluster({ className }: FloralProps) {
  return (
    <svg className={className} viewBox="0 0 180 160" fill="none" aria-hidden="true">
      <g>
        {[
          [48, 58, '#9bb8d4'],
          [72, 42, '#b7d2e9'],
          [96, 50, '#8eafd0'],
          [62, 74, '#dcebf7'],
          [88, 78, '#a9c6e0'],
          [112, 68, '#c5daf0'],
          [78, 98, '#93b4d2'],
          [104, 96, '#d5e6f5'],
          [54, 92, '#b7d2e9'],
        ].map(([cx, cy, fill], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <ellipse cx="0" cy="-7" rx="7" ry="9" fill={fill as string} />
            <ellipse cx="7" cy="0" rx="9" ry="7" fill={fill as string} />
            <ellipse cx="0" cy="7" rx="7" ry="9" fill={fill as string} />
            <ellipse cx="-7" cy="0" rx="9" ry="7" fill={fill as string} />
            <circle cx="0" cy="0" r="3.2" fill="#f7fbfe" />
          </g>
        ))}
      </g>
      <path d="M92 118 C86 132 78 146 70 156" stroke="#829B7D" strokeWidth="2.2" />
      <path d="M70 128 C58 124 46 128 40 138 C54 136 64 134 70 128Z" fill="#829B7D" />
      <path d="M84 140 C96 136 110 140 118 150 C104 148 92 146 84 140Z" fill="#6f8a6c" />
    </svg>
  )
}

export function WhiteRose({ className }: FloralProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="58" r="28" fill="#f4f7fb" />
      <path d="M60 34 C72 38 80 50 76 62 C70 54 64 50 60 50 C56 50 50 54 44 62 C40 50 48 38 60 34Z" fill="#ffffff" />
      <path d="M38 58 C42 46 54 42 60 50 C54 54 50 60 50 68 C42 68 36 64 38 58Z" fill="#eef3f8" />
      <path d="M82 58 C78 46 66 42 60 50 C66 54 70 60 70 68 C78 68 84 64 82 58Z" fill="#f8fbfe" />
      <path d="M48 76 C54 70 66 70 72 76 C68 84 52 84 48 76Z" fill="#ffffff" />
      <circle cx="60" cy="58" r="8" fill="#f3efe4" />
      <path d="M60 86 C58 98 54 108 50 116" stroke="#829B7D" strokeWidth="2" />
      <path d="M56 98 C46 96 38 100 34 108 C44 106 52 104 56 98Z" fill="#829B7D" />
    </svg>
  )
}

export function LeafSpray({ className }: FloralProps) {
  return (
    <svg className={className} viewBox="0 0 140 180" fill="none" aria-hidden="true">
      <path d="M70 170 C68 120 74 80 70 18" stroke="#829B7D" strokeWidth="2" />
      <path d="M70 48 C48 42 30 52 24 70 C46 66 62 60 70 48Z" fill="#829B7D" />
      <path d="M70 78 C94 70 114 80 120 98 C98 94 80 88 70 78Z" fill="#6f8a6c" />
      <path d="M70 108 C46 104 28 116 24 134 C46 128 62 120 70 108Z" fill="#8aa384" />
      <path d="M70 136 C92 132 110 142 116 158 C96 154 80 146 70 136Z" fill="#829B7D" />
    </svg>
  )
}

export function FloralCorner({
  className,
  flip = false,
}: FloralProps & { flip?: boolean }) {
  return (
    <div
      className={`pointer-events-none ${className ?? ''}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <img
        src={assetUrl('images/floral-corner.jpg')}
        alt=""
        className="h-full w-full object-contain object-left-top mix-blend-multiply"
      />
    </div>
  )
}

export function PhotoHydrangea({ className }: FloralProps) {
  return (
    <img
      src={assetUrl('images/floral-hydrangea.jpg')}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none object-contain mix-blend-multiply [mask-image:radial-gradient(circle,black_58%,transparent_78%)] ${className ?? ''}`}
    />
  )
}

export function FloralDivider({ className }: FloralProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className ?? ''}`} aria-hidden="true">
      <span className="h-px w-12 bg-muted/50 sm:w-20" />
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
        <path d="M2 8 H10" stroke="#7898B5" />
        <circle cx="14" cy="8" r="3" fill="#B7D2E9" stroke="#172344" strokeWidth="0.6" />
        <path d="M18 8 H26" stroke="#7898B5" />
      </svg>
      <span className="h-px w-12 bg-muted/50 sm:w-20" />
    </div>
  )
}

export function ArchFrame({ className }: FloralProps) {
  return (
    <svg className={className} viewBox="0 0 320 460" fill="none" aria-hidden="true">
      <path
        d="M28 430 V168 C28 78 78 28 160 28 C242 28 292 78 292 168 V430"
        stroke="#B7D2E9"
        strokeWidth="8"
      />
      <path
        d="M40 430 V170 C40 88 86 42 160 42 C234 42 280 88 280 170 V430"
        stroke="#172344"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
    </svg>
  )
}
