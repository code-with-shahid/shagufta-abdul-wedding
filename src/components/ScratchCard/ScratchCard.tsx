import { motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { scratchMessage } from '../../data/wedding'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const REVEAL_THRESHOLD = 0.48

export function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const revealedRef = useRef(false)
  const [revealed, setRevealed] = useState(false)
  const reduced = usePrefersReducedMotion()

  const paintCover = useCallback((canvas: HTMLCanvasElement, width: number, height: number) => {
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const gradient = ctx.createLinearGradient(0, 0, width, height)
    gradient.addColorStop(0, '#8eafd0')
    gradient.addColorStop(0.5, '#b7d2e9')
    gradient.addColorStop(1, '#7898b5')
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)

    ctx.strokeStyle = 'rgba(255,255,255,0.28)'
    ctx.lineWidth = 1
    for (let x = 16; x < width; x += 28) {
      for (let y = 16; y < height; y += 28) {
        ctx.beginPath()
        ctx.arc(x, y, 7, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    ctx.fillStyle = 'rgba(23,35,68,0.78)'
    ctx.font = `${Math.max(16, width / 22)}px "Cormorant Garamond", serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('Scratch gently to reveal', width / 2, height / 2)
  }, [])

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || revealedRef.current) return
    const parent = canvas.parentElement
    if (!parent) return

    const ratio = window.devicePixelRatio || 1
    const width = parent.clientWidth
    const height = parent.clientHeight
    canvas.width = Math.floor(width * ratio)
    canvas.height = Math.floor(height * ratio)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    paintCover(canvas, width, height)
  }, [paintCover])

  useEffect(() => {
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [resizeCanvas])

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || revealedRef.current) return
    const rect = canvas.getBoundingClientRect()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(clientX - rect.left, clientY - rect.top, 22, 0, Math.PI * 2)
    ctx.fill()
  }

  const measureReveal = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || revealedRef.current) return
    const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let cleared = 0
    let total = 0
    for (let i = 3; i < sample.length; i += 16) {
      total += 1
      if (sample[i] < 20) cleared += 1
    }
    if (total > 0 && cleared / total >= REVEAL_THRESHOLD) {
      revealedRef.current = true
      setRevealed(true)
    }
  }

  const pointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    drawing.current = true
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Some browsers reject capture for certain pointer types.
    }
    scratchAt(event.clientX, event.clientY)
  }

  const pointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return
    scratchAt(event.clientX, event.clientY)
  }

  const pointerUp = () => {
    drawing.current = false
    measureReveal()
  }

  return (
    <section className="section-shell bg-white px-4 py-20">
      <Reveal>
        <SectionHeading title="A Little Surprise" subtitle="Scratch to Reveal Our Special Message" />
        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-[28px] border border-sky bg-powder shadow-[var(--shadow-soft)] sm:aspect-[16/10]">
          <div className="paper absolute inset-0 flex items-center justify-center px-6 text-center sm:px-10">
            <p className="font-display text-xl leading-8 text-navy sm:text-2xl sm:leading-9">{scratchMessage}</p>
          </div>
          {!revealed ? (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 h-full w-full touch-none cursor-pointer"
              onPointerDown={pointerDown}
              onPointerMove={pointerMove}
              onPointerUp={pointerUp}
              onPointerCancel={pointerUp}
              aria-label="Scratch card. Scratch to reveal the special message."
            />
          ) : (
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-[28px] ring-2 ring-sky/70"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}
        </div>
        <p className="mt-4 text-center font-body text-sm text-muted">
          {revealed ? 'May Allah bless this gathering.' : 'Use your finger or cursor to scratch the card.'}
        </p>
      </Reveal>
    </section>
  )
}
