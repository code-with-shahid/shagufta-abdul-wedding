import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { assetUrl } from '../lib/assets'

type MusicContextValue = {
  isPlaying: boolean
  isMuted: boolean
  isReady: boolean
  error: string | null
  start: () => Promise<void>
  togglePlay: () => Promise<void>
  toggleMute: () => void
}

export const MusicContext = createContext<MusicContextValue | null>(null)

const DEFAULT_VOLUME = 0.42

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const audio = new Audio(assetUrl('audio/Kudmayi.mp3'))
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = DEFAULT_VOLUME
    audio.setAttribute('playsinline', 'true')
    audioRef.current = audio

    const onCanPlay = () => setIsReady(true)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onError = () => {
      setError('The wedding song could not be loaded. Please try again.')
      setIsPlaying(false)
    }

    audio.addEventListener('canplaythrough', onCanPlay)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)

    return () => {
      audio.pause()
      audio.removeEventListener('canplaythrough', onCanPlay)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  const start = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      setError(null)
      audio.muted = false
      setIsMuted(false)
      await audio.play()
    } catch {
      setError('Tap play to start the wedding song.')
    }
  }, [])

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      setError(null)
      if (audio.paused) {
        await audio.play()
      } else {
        audio.pause()
      }
    } catch {
      setError('Playback was blocked. Please tap play again.')
    }
  }, [])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setIsMuted(audio.muted)
  }, [])

  const value = useMemo(
    () => ({ isPlaying, isMuted, isReady, error, start, togglePlay, toggleMute }),
    [isPlaying, isMuted, isReady, error, start, togglePlay, toggleMute],
  )

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}
