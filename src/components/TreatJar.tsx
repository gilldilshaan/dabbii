import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DabbiMascot } from './DabbiMascot'
import {
  BoneDoodle,
  DaisyDoodle,
  PawPrint,
  ScallopEdge,
  SparkleStar,
  TinyHeartDoodle,
} from './Doodles'

interface TreatOption {
  id: string
  label: string
  reaction: string
  color: string
  isRoti?: boolean
}

const TREATS: TreatOption[] = [
  {
    id: 'chicken',
    label: '🍗 Chicken',
    reaction: 'Chicken!! Big black ears perked up — instant 10/10 happy wags!',
    color: 'bg-[#FFD4C2] hover:bg-[#FFC4AC]',
  },
  {
    id: 'bread',
    label: '🍞 Bread',
    reaction: 'The quiet kitchen stare at Mumma worked! Bread accepted with love.',
    color: 'bg-[#FFEBA8] hover:bg-[#FFE38A]',
  },
  {
    id: 'pizza',
    label: '🍕 Pizza',
    reaction: 'Pizza night!! Dabbu says he definitely deserves the cheesy corner.',
    color: 'bg-[#FFDDE5] hover:bg-[#FFC7D5]',
  },
  {
    id: 'paneer',
    label: '🧀 Paneer',
    reaction: 'Soft paneer! Approved by the tiniest gourmet food critic.',
    color: 'bg-[#FFFFFF] hover:bg-[#FFF5D9]',
  },
  {
    id: 'burger',
    label: '🍔 Burger',
    reaction: 'Ooh a burger! Dabbi is suddenly sitting very politely on his rug.',
    color: 'bg-[#FFE2C2] hover:bg-[#FFD4A6]',
  },
  {
    id: 'sweets',
    label: '🍰 Cake, Ladoo & Barfi',
    reaction: 'SWEET TOOTH ACTIVATED! Best day in Dabbi’s entire royal life.',
    color: 'bg-[#FFD3E3] hover:bg-[#FFC0D7]',
  },
  {
    id: 'belly',
    label: '🐾 Belly rub',
    reaction: 'Instant rollover! Little paws floating straight up in the air.',
    color: 'bg-[#E8DFFF] hover:bg-[#D9CCFF]',
  },
  {
    id: 'roti',
    label: '🫓 Offer Roti',
    reaction: 'Roti?! Absolutely not. Dabbi is politely backing away toward the door.',
    color: 'bg-[#DDF3E5] hover:bg-[#C7EAD4]',
    isRoti: true,
  },
]

interface BurstParticle {
  id: number
  x: number
  y: number
  rot: number
  kind: 'heart' | 'paw' | 'star' | 'bone'
}

export function TreatJar() {
  const [selected, setSelected] = useState<TreatOption | null>(null)
  const [treatCount, setTreatCount] = useState(0)
  const [refusedCount, setRefusedCount] = useState(0)
  const [bursts, setBursts] = useState<BurstParticle[]>([])
  const [shakeKey, setShakeKey] = useState(0)

  const handleTreat = (treat: TreatOption) => {
    setSelected(treat)
    setShakeKey((k) => k + 1)

    if (treat.isRoti) {
      setRefusedCount((c) => c + 1)
      return
    }

    setTreatCount((c) => c + 1)
    const now = Date.now()
    const kinds: BurstParticle['kind'][] = ['heart', 'paw', 'star', 'bone']
    const next: BurstParticle[] = Array.from({ length: 10 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 10 + (Math.random() - 0.5) * 0.4
      const dist = 66 + Math.random() * 48
      return {
        id: now + idx,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 24,
        rot: (Math.random() - 0.5) * 55,
        kind: kinds[idx % kinds.length],
      }
    })
    setBursts(next)
  }

  return (
    <section
      id="treats"
      className="polka-white relative overflow-hidden bg-butter px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <DaisyDoodle className="pointer-events-none absolute top-10 left-6 hidden h-14 w-14 opacity-90 md:block" />
      <BoneDoodle
        className="float-cute pointer-events-none absolute right-10 bottom-16 hidden w-16 -rotate-12 opacity-80 md:block"
        fill="#FFFFFF"
        stroke="#59454A"
      />

      <div className="mx-auto max-w-3xl">
        <div className="die-cut relative rounded-[2.4rem] bg-cream p-6 text-center sm:p-9">
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-pink px-4 py-1 font-hand text-2xl leading-none font-bold text-cocoa">
            <PawPrint className="h-4 w-4 text-[#D8698A]" />
            Spoil Dabbu corner!
          </span>

          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-cocoa sm:text-4xl">
            Dabbi&apos;s treat &amp; belly-rub bowl
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-base font-semibold text-cocoa-soft">
            Chicken was his happiness. Roti was his enemy. Pick a snack to spoil him!
          </p>

          {/* Speech bubble + ceramic bowl + chicken-holding Dabbi mascot */}
          <div className="relative mx-auto mt-6 flex max-w-lg flex-col items-center">
            <div className="mb-3 flex min-h-[70px] w-full items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selected?.id ?? 'idle'}-${shakeKey}`}
                  initial={{ opacity: 0, y: 8, scale: 0.92 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    x: selected?.isRoti ? [0, -8, 8, -6, 6, 0] : 0,
                  }}
                  exit={{ opacity: 0, y: -6, scale: 0.95 }}
                  transition={{ duration: selected?.isRoti ? 0.42 : 0.28 }}
                  className={`relative rounded-2xl border-[3px] px-4 py-2.5 font-hand text-[1.45rem] leading-tight font-bold shadow-sm sm:text-[1.6rem] ${
                    selected?.isRoti
                      ? 'border-pink-deep bg-pink text-cocoa'
                      : 'border-sky-deep/60 bg-sky/75 text-cocoa'
                  }`}
                >
                  {selected
                    ? selected.reaction
                    : 'Waiting politely by the kitchen for snacks…'}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-r-[3px] border-b-[3px] ${
                      selected?.isRoti
                        ? 'border-pink-deep bg-pink'
                        : 'border-sky-deep/60 bg-sky/75'
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
              <div className="relative flex h-24 w-44 items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 z-20"
              >
                <AnimatePresence>
                  {bursts.map((b) => (
                    <motion.span
                      key={b.id}
                      initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                      animate={{
                        x: b.x,
                        y: b.y,
                        scale: [0.3, 1.2, 0.85],
                        opacity: [1, 1, 0],
                        rotate: b.rot,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.92, ease: 'easeOut' }}
                      style={{ position: 'absolute', left: -10, top: -10 }}
                    >
                      {b.kind === 'heart' ? (
                        <TinyHeartDoodle className="h-5 w-5" color="#F48CA8" filled />
                      ) : b.kind === 'paw' ? (
                        <PawPrint className="h-5 w-5 text-[#A78FE8]" />
                      ) : b.kind === 'star' ? (
                        <SparkleStar className="h-5 w-5" color="#E5BF52" />
                      ) : (
                        <BoneDoodle className="h-4.5 w-8" fill="#FFFFFF" stroke="#59454A" />
                      )}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

              <motion.div
                key={`bowl-${shakeKey}`}
                animate={
                  selected?.isRoti
                    ? { x: [0, -7, 7, -5, 5, 0] }
                    : selected
                      ? { scale: [1, 1.09, 0.97, 1], rotate: [0, -3, 3, 0] }
                      : {}
                }
                transition={{ duration: 0.38 }}
              >
                <svg
                  viewBox="0 0 180 86"
                  className="h-22 w-46 drop-shadow-sm"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="90"
                    cy="24"
                    rx="66"
                    ry="13"
                    fill="#FFE8CC"
                    stroke="#59454A"
                    strokeWidth="2.8"
                  />
                  {treatCount > 0 && (
                    <g>
                      <circle cx="72" cy="21" r="7.5" fill="#F2B880" stroke="#59454A" strokeWidth="1.8" />
                      <circle cx="92" cy="18" r="8.5" fill="#E69A64" stroke="#59454A" strokeWidth="1.8" />
                      <circle cx="109" cy="22" r="7" fill="#FAD09E" stroke="#59454A" strokeWidth="1.8" />
                    </g>
                  )}
                  <path
                    d="M24 24 L12 68 Q12 78 90 78 Q168 78 168 68 L156 24 Q156 36 90 36 Q24 36 24 24 Z"
                    fill="#FFDDE5"
                    stroke="#59454A"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M35 38 L28 64"
                    stroke="#FFFFFF"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <text
                    x="90"
                    y="61"
                    textAnchor="middle"
                    fill="#59454A"
                    fontFamily="Fredoka, sans-serif"
                    fontSize="21"
                    fontWeight="700"
                  >
                    DABBI
                  </text>
                </svg>
              </motion.div>
              </div>

              {/* Hoverable illustrated Dabbi holding a chicken drumstick */}
              <DabbiMascot
                pose="chicken"
                className="inline-flex h-24 w-24 shrink-0 sm:h-28 sm:w-28"
                hoverNote="Dabbi approved 🍗"
                clickNote="Did somebody say chicken, bread, pizza, or ladoo?!"
                caption="taste tester"
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold text-cocoa">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1 shadow-2xs">
                <PawPrint className="h-3.5 w-3.5 text-[#4F9A6E]" />
                {treatCount} {treatCount === 1 ? 'treat & rub' : 'treats & rubs'} given
              </span>
              {refusedCount > 0 && (
                <span className="rounded-full bg-pink px-3.5 py-1 shadow-2xs">
                  {refusedCount} {refusedCount === 1 ? 'roti' : 'rotis'} rejected!
                </span>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {TREATS.map((treat) => (
              <button
                key={treat.id}
                type="button"
                onClick={() => handleTreat(treat)}
                className={`kawaii-btn cursor-pointer rounded-full px-4.5 py-2.5 text-sm font-bold text-cocoa ${treat.color}`}
              >
                {treat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#E8DFFF" />
      </div>
    </section>
  )
}
