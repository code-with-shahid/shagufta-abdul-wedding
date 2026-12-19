import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useMusic } from '../../hooks/useMusic'

export function MusicPlayer() {
  const { isPlaying, isMuted, error, togglePlay, toggleMute } = useMusic()

  return (
    <div className="fixed bottom-3 right-3 z-40 flex items-center gap-1 rounded-full border border-sky bg-white/95 px-1.5 py-1.5 shadow-[var(--shadow-soft)] backdrop-blur sm:bottom-4 sm:right-4 sm:gap-2 sm:px-2 sm:py-2">
      <button
        type="button"
        onClick={() => void togglePlay()}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <div className={`music-bars flex h-5 items-end gap-0.5 text-navy ${isPlaying && !isMuted ? '' : 'opacity-40'}`} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <button
        type="button"
        onClick={toggleMute}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy"
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      {error ? <span className="sr-only">{error}</span> : null}
    </div>
  )
}
