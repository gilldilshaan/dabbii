import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { DABBI_MOMENTS } from '../data/dabbi'
import { PawPrint, TinyHeartDoodle } from './Doodles'

/**
 * Interactive floating paw-print button in the bottom-left corner
 * that reveals a cute surprise Dabbi memory — plus pops up one gentle
 * love note automatically as she scrolls into his storybook world.
 */
export function SurpriseToast() {
  const [note, setNote] = useState<string | null>(null)
  const [autoShown, setAutoShown] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (autoShown) return
      const ratio = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)
      if (ratio > 0.42) {
        setAutoShown(true)
        setNote('Psst… click any Dabbi illustration to make him roll over or say hi!')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [autoShown])

  useEffect(() => {
    if (!note) return
    const timer = window.setTimeout(() => setNote(null), 6500)
    return () => window.clearTimeout(timer)
  }, [note])

  const showRandomPawMemory = () => {
    const pick = DABBI_MOMENTS[Math.floor(Math.random() * DABBI_MOMENTS.length)]
    setNote(pick.text)
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2.5 sm:bottom-6 sm:left-6">
      <AnimatePresence>
        {note && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            className="die-cut-sm relative max-w-[260px] rounded-2xl bg-cream px-4 py-3 pr-8 text-left"
          >
            <button
              type="button"
              onClick={() => setNote(null)}
              aria-label="Dismiss surprise note"
              className="absolute top-2 right-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-pink/60 text-cocoa hover:bg-pink"
            >
              <X className="h-3 w-3" />
            </button>
            <p className="flex items-center gap-1 text-[11px] font-extrabold text-[#D8698A]">
              <TinyHeartDoodle className="h-3 w-3" color="#F48CA8" filled />
              Little paw note
            </p>
            <p className="mt-1 font-hand text-[1.35rem] leading-tight font-bold text-cocoa">
              {note}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={showRandomPawMemory}
        aria-label="Click paw print for a cute Dabbi memory"
        className="kawaii-btn hover-wag inline-flex cursor-pointer items-center gap-2 rounded-full bg-butter px-3.5 py-2.5 text-xs font-extrabold text-cocoa"
      >
        <PawPrint className="h-4.5 w-4.5 text-[#D8698A]" />
        <span className="hidden sm:inline">Tap paw for surprise</span>
      </button>
    </div>
  )
}
