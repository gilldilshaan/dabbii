import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { DABBI_MOMENTS } from '../data/dabbi'
import { BoneDoodle, PawPrint, ScallopEdge, WashiTape } from './Doodles'

const SLIP_BG = {
  blush: 'bg-[#FFDDE5]',
  sage: 'bg-[#DDF3E5]',
  lavender: 'bg-[#E8DFFF]',
  peach: 'bg-[#FFE5CE]',
  cream: 'bg-[#FFFFFF]',
} as const

export function MemoryGenerator() {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [seen, setSeen] = useState<number[]>([0])
  const [slipRot, setSlipRot] = useState(-1.6)

  const current = DABBI_MOMENTS[currentIdx]

  const drawMoment = () => {
    const unseen = DABBI_MOMENTS.map((_, i) => i).filter(
      (i) => !seen.includes(i) && i !== currentIdx,
    )
    const pool =
      unseen.length > 0
        ? unseen
        : DABBI_MOMENTS.map((_, i) => i).filter((i) => i !== currentIdx)

    const nextIdx = pool[Math.floor(Math.random() * pool.length)]
    setCurrentIdx(nextIdx)
    setSlipRot(Number(((Math.random() - 0.5) * 5).toFixed(1)))
    setSeen((prev) => (prev.includes(nextIdx) ? prev : [...prev, nextIdx]))
  }

  return (
    <section
      id="moments"
      className="polka-white relative overflow-hidden bg-butter px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <BoneDoodle
        className="float-cute pointer-events-none absolute top-14 left-8 hidden w-15 -rotate-12 opacity-75 md:block"
        fill="#FFFFFF"
      />

      <div className="mx-auto max-w-2xl text-center">
        <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#D99A26]">
          <PawPrint className="h-4 w-4 text-pink-deep" />
          Little jar of smiles
        </span>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
          Need a Dabbi moment?
        </h2>
        <p className="mx-auto mt-2.5 max-w-lg text-base font-bold text-cocoa/80">
          Pull a cute sticker note whenever you want a quick giggle!
        </p>

        {/* Stacked pastel sticker slips */}
        <div className="relative mx-auto mt-9 flex min-h-[200px] max-w-lg items-center justify-center">
          <div
            aria-hidden="true"
            className="die-cut absolute inset-x-4 top-2 bottom-2 -rotate-3 rounded-[2rem] bg-mint"
          />
          <div
            aria-hidden="true"
            className="die-cut absolute inset-x-2 top-1 bottom-1 rotate-2 rounded-[2rem] bg-sky"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentIdx}-${seen.length}`}
              initial={{ opacity: 0, y: 18, scale: 0.92, rotate: slipRot - 3 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: slipRot }}
              exit={{ opacity: 0, y: -16, scale: 0.94, rotate: slipRot + 3 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className={`die-cut relative w-full rounded-[2rem] px-7 py-8 sm:px-10 sm:py-10 ${SLIP_BG[current.tint]}`}
            >
              <WashiTape
                color={current.tint === 'cream' ? 'peach' : current.tint}
                className="absolute -top-3.5 left-1/2 h-6 w-22 -translate-x-1/2 rotate-1"
              />

              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1 font-hand text-xl leading-none font-bold text-cocoa shadow-2xs">
                <PawPrint className="h-3.5 w-3.5 text-pink-deep" />
                {current.tag}
              </div>

              <p className="font-display text-2xl font-semibold leading-snug text-cocoa sm:text-[1.7rem]">
                &ldquo;{current.text}&rdquo;
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-9 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={drawMoment}
            className="kawaii-btn inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F48CA8] px-8 py-4 font-display text-lg font-semibold text-white hover:bg-[#EE7A99]"
          >
            <Sparkles className="h-5 w-5 text-butter" />
            <span>Give me a little Dabbi moment ♡</span>
          </button>

          <p className="rounded-full bg-white/80 px-4 py-1 text-xs font-extrabold text-cocoa-soft">
            {seen.length} of {DABBI_MOMENTS.length} moments discovered
            {seen.length === DABBI_MOMENTS.length ? ' — you found them all!' : ''}
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFDDE5" />
      </div>
    </section>
  )
}
