import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Send } from 'lucide-react'
import { BoneDoodle, DaisyDoodle, PawPrint, ScallopEdge, TinyHeartDoodle } from './Doodles'

interface WishNote {
  id: string
  from: string
  text: string
  bg: string
  rot: number
}

const STORAGE_KEY = 'dabbi-wish-jar-notes-v1'

const SEED_NOTES: WishNote[] = [
  {
    id: 'seed-1',
    from: 'Japji',
    text: 'Saving the warmest patch of sunlight and extra chicken for you, always.',
    bg: 'bg-[#FFDDE5]',
    rot: -2,
  },
  {
    id: 'seed-2',
    from: 'Papa',
    text: 'Still waiting for someone to run behind me and tang my feet when I walk in.',
    bg: 'bg-[#D9EEFF]',
    rot: 1.8,
  },
  {
    id: 'seed-3',
    from: 'Mumma',
    text: 'The kitchen doorway will always miss your quiet little bread stare.',
    bg: 'bg-[#FFF0B5]',
    rot: -1.4,
  },
]

const NOTE_COLORS = [
  'bg-[#FFDDE5]',
  'bg-[#FFF0B5]',
  'bg-[#D9EEFF]',
  'bg-[#E8DFFF]',
  'bg-[#FFFFFF]',
]

export function DabbiWishJar() {
  const [notes, setNotes] = useState<WishNote[]>(() => {
    if (typeof window === 'undefined') return SEED_NOTES
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (!saved) return SEED_NOTES
      const parsed = JSON.parse(saved) as WishNote[]
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_NOTES
    } catch {
      return SEED_NOTES
    }
  })

  const [text, setText] = useState('')
  const [from, setFrom] = useState('Japji')
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    } catch {
      // Ignore storage quota errors
    }
  }, [notes])

  const handleAdd = (e: FormEvent) => {
    e.preventDefault()
    const clean = text.trim()
    if (!clean) return
    const nextNote: WishNote = {
      id: `note-${Date.now()}`,
      from: from.trim() || 'With love',
      text: clean,
      bg: NOTE_COLORS[notes.length % NOTE_COLORS.length],
      rot: Number(((Math.random() - 0.5) * 4.4).toFixed(1)),
    }
    setNotes((prev) => [nextNote, ...prev])
    setText('')
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 2600)
  }

  return (
    <section
      id="wish-jar"
      className="polka-white relative overflow-hidden bg-mint px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <DaisyDoodle
        className="pointer-events-none absolute top-12 right-8 hidden h-14 w-14 opacity-85 md:block"
        petalColor="#FFFFFF"
      />
      <BoneDoodle
        className="float-cute pointer-events-none absolute bottom-16 left-8 hidden w-14 -rotate-12 opacity-75 md:block"
        fill="#FFFFFF"
      />

      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#4F9A6E]">
            <Heart className="h-4 w-4 fill-pink-deep text-pink-deep" />
            Leave a little love note
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
            Dabbi&apos;s keepsake jar
          </h2>
          <p className="mt-2.5 text-base font-bold text-cocoa/80 sm:text-lg">
            Write a tiny note whenever you miss him — it stays safely tucked right here in your browser!
          </p>
        </div>

        {/* Interactive note composer */}
        <form
          onSubmit={handleAdd}
          className="die-cut mx-auto mt-8 max-w-2xl rounded-[2rem] bg-cream p-5 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Your name"
              maxLength={28}
              aria-label="Your name"
              className="rounded-2xl border-2 border-cocoa/12 bg-white px-4 py-3 text-sm font-bold text-cocoa placeholder:text-cocoa-soft/60 focus:border-pink-deep focus:outline-none sm:w-36"
            />
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a sweet memory or note for Dabbi…"
              maxLength={140}
              aria-label="Note for Dabbi"
              className="flex-1 rounded-2xl border-2 border-cocoa/12 bg-white px-4 py-3 text-sm font-bold text-cocoa placeholder:text-cocoa-soft/60 focus:border-pink-deep focus:outline-none"
            />
            <button
              type="submit"
              className="kawaii-btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#F48CA8] px-5 py-3 font-display text-base font-semibold text-white hover:bg-[#EE7A99]"
            >
              <Send className="h-4 w-4" />
              Tuck in jar!
            </button>
          </div>

          <AnimatePresence>
            {justAdded && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-3 flex items-center justify-center gap-1.5 font-hand text-xl font-bold text-[#4F9A6E]"
              >
                <TinyHeartDoodle className="h-4 w-4" color="#F48CA8" filled />
                Tucked safely into Dabbi&apos;s jar!
              </motion.p>
            )}
          </AnimatePresence>
        </form>

        {/* Pinned love notes grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {notes.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.85, y: -14, rotate: note.rot - 3 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: note.rot }}
                whileHover={{ rotate: 0, y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className={`die-cut rounded-[1.8rem] p-5 ${note.bg}`}
              >
                <p className="font-hand text-[1.5rem] leading-snug font-bold text-cocoa">
                  &ldquo;{note.text}&rdquo;
                </p>
                <div className="mt-3 flex items-center justify-between border-t-2 border-dashed border-cocoa/12 pt-2.5">
                  <span className="text-xs font-extrabold text-cocoa-soft">
                    — {note.from}
                  </span>
                  <PawPrint className="h-4 w-4 text-pink-deep/80" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFDDE5" />
      </div>
    </section>
  )
}
