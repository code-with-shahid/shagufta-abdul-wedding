import { useEffect, useState } from 'react'
import { Countdown } from './components/Countdown/Countdown'
import { Couple } from './components/Couple/Couple'
import { Footer } from './components/Footer/Footer'
import { Hero } from './components/Hero/Hero'
import { InvitationOpening } from './components/InvitationOpening/InvitationOpening'
import { MusicPlayer } from './components/MusicPlayer/MusicPlayer'
import { Navbar } from './components/Navbar/Navbar'
import { QuranicVerse } from './components/QuranicVerse/QuranicVerse'
import { RSVP } from './components/RSVP/RSVP'
import { ScratchCard } from './components/ScratchCard/ScratchCard'
import { WeddingEvents } from './components/WeddingEvents/WeddingEvents'
import { MusicProvider } from './context/MusicContext'
import { useMusic } from './hooks/useMusic'

function InvitationApp() {
  const [opened, setOpened] = useState(false)
  const { start } = useMusic()

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  const openInvitation = () => {
    setOpened(true)
    void start()
  }

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <InvitationOpening open={opened} onOpen={openInvitation} />
      <div aria-hidden={!opened} className={opened ? '' : 'invisible'}>
        <Navbar />
        <main className="pb-8">
          <Hero />
          <ScratchCard />
          <Countdown />
          <Couple />
          <QuranicVerse />
          <WeddingEvents />
          <RSVP />
        </main>
        <Footer />
        {opened ? <MusicPlayer /> : null}
      </div>
    </>
  )
}

export default function App() {
  return (
    <MusicProvider>
      <InvitationApp />
    </MusicProvider>
  )
}
