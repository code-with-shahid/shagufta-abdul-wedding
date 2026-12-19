import { useEffect, useState } from 'react'
import { countdownTargetIso } from '../data/wedding'

export type CountdownParts = {
  days: number
  hours: number
  minutes: number
  seconds: number
  complete: boolean
}

function getCountdownParts(now: number): CountdownParts {
  const target = new Date(countdownTargetIso).getTime()
  const diff = Math.max(0, target - now)

  if (diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, complete: true }
  }

  const totalSeconds = Math.floor(diff / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    complete: false,
  }
}

export function useCountdown() {
  const [parts, setParts] = useState<CountdownParts>(() => getCountdownParts(Date.now()))

  useEffect(() => {
    const tick = () => setParts(getCountdownParts(Date.now()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return parts
}
