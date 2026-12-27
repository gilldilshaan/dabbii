import { MotionConfig } from 'framer-motion'
import { PhotoProvider } from './context/PhotoContext'
import { AmbientEffects } from './components/AmbientEffects'
import { ScrapbookNav } from './components/ScrapbookNav'
import { HeroSection } from './components/HeroSection'
import { MeetDabbi } from './components/MeetDabbi'
import { TreatJar } from './components/TreatJar'
import { MemoryCards } from './components/MemoryCards'
import { LittleDabbi } from './components/LittleDabbi'
import { TogetherMoments } from './components/TogetherMoments'
import { PhotoAlbum } from './components/PhotoAlbum'
import { PersonalityQuiz } from './components/PersonalityQuiz'
import { MidnightDoor } from './components/MidnightDoor'
import { LetterSection } from './components/LetterSection'
import { MemoryGenerator } from './components/MemoryGenerator'
import { ClosingSection } from './components/ClosingSection'
import { PhotoTray } from './components/PhotoTray'
import { SurpriseToast } from './components/SurpriseToast'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PhotoProvider>
        <div className="relative min-h-screen bg-cream text-cocoa">
          <AmbientEffects />
          <ScrapbookNav />

          <main>
            <HeroSection />
            <MeetDabbi />
            <TreatJar />
            <MemoryCards />
            <LittleDabbi />
            <TogetherMoments />
            <PhotoAlbum />
            <PersonalityQuiz />
            <MidnightDoor />
            <LetterSection />
            <MemoryGenerator />
          </main>

          <ClosingSection />
          <SurpriseToast />
          <PhotoTray />
        </div>
      </PhotoProvider>
    </MotionConfig>
  )
}

export default App
