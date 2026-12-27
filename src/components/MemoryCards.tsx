import { useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCw } from 'lucide-react'
import { DABBI_BONUS_MEMORIES, DABBI_MEMORIES, type MemoryCardItem } from '../data/dabbi'
import { DabbiMascot } from './DabbiMascot'
import {
  BoneDoodle,
  CloudDoodle,
  MemoryDoodleIcon,
  PawPrint,
  ScallopEdge,
  SparkleStar,
  WashiTape,
} from './Doodles'

const STICKER_STYLES: Record<MemoryCardItem['tint'], string> = {
  peach: 'bg-[#FFE5CE]',
  sage: 'bg-[#DDF3E5]',
  cream: 'bg-[#FFF0B5]',
  lavender: 'bg-[#E8DFFF]',
  blush: 'bg-[#FFDDE5]',
  ivory: 'bg-[#FFFFFF]',
}

function FlipStickerCard({ item, index }: { item: MemoryCardItem; index: number }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, rotate: item.rotation * 1.3 }}
      whileInView={{ opacity: 1, y: 0, rotate: item.rotation }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.3) }}
      className="perspective-1000 relative"
    >
      <WashiTape
        color={item.tape}
        className="absolute -top-3 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rotate-1"
      />

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${item.title}. ${flipped ? 'Show front sticker' : 'Flip for extra note'}`}
        className="group relative block h-full min-h-[255px] w-full cursor-pointer text-left"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="preserve-3d relative h-full min-h-[255px] w-full"
        >
          {/* Front collectible sticker */}
          <div
            className={`backface-hidden die-cut flex h-full min-h-[255px] flex-col rounded-[2rem] p-5 transition-transform duration-200 group-hover:-translate-y-2 group-hover:rotate-[1deg] ${STICKER_STYLES[item.tint]}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="hover-wag flex h-14 w-14 items-center justify-center rounded-2xl border-3 border-white bg-white/90 shadow-sm">
                <MemoryDoodleIcon icon={item.icon} className="h-10 w-10" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border-2 border-white bg-white/85 px-3 py-1 font-hand text-lg leading-none font-bold text-cocoa shadow-2xs">
                <PawPrint className="h-3 w-3 text-pink-deep" />
                {item.tag}
              </span>
            </div>

            <h3 className="mt-4 font-display text-[1.22rem] leading-tight font-bold text-cocoa">
              {item.title}
            </h3>

            <p className="mt-2 flex-1 text-[0.95rem] font-bold leading-snug text-cocoa/85">
              {item.quote}
            </p>

            <div className="mt-3.5 flex items-center gap-1.5 text-xs font-extrabold text-cocoa/65 transition group-hover:text-cocoa">
              <RotateCw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
              <span>Tap to flip sticker!</span>
            </div>
          </div>

          {/* Back diary note */}
          <div
            style={{ transform: 'rotateY(180deg)' }}
            className="backface-hidden die-cut absolute inset-0 flex h-full min-h-[255px] flex-col justify-between rounded-[2rem] bg-cream p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-cocoa/15 pb-2.5">
                <span className="font-display text-base font-bold text-cocoa">
                  {item.title}
                </span>
                <PawPrint className="h-4.5 w-4.5 shrink-0 text-pink-deep" />
              </div>
              <p className="mt-3.5 font-hand text-[1.45rem] leading-[1.3] font-semibold text-cocoa">
                &ldquo;{item.backNote}&rdquo;
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs font-extrabold text-cocoa-soft">
              <span>Secret diary note</span>
              <span className="inline-flex items-center gap-1">
                <RotateCw className="h-3 w-3" /> Flip back
              </span>
            </div>
          </div>
        </motion.div>
      </button>
    </motion.div>
  )
}

export function MemoryCards() {
  return (
    <section
      id="memories"
      className="polka-white relative overflow-hidden bg-lavender px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <CloudDoodle className="pointer-events-none absolute top-10 left-4 hidden w-32 opacity-80 md:block" />
      <BoneDoodle className="pointer-events-none absolute top-12 right-8 hidden w-14 rotate-12 opacity-75 md:block" />
      <SparkleStar
        className="pointer-events-none absolute bottom-16 left-10 hidden h-7 w-7 md:block"
        color="#FFFFFF"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-6">
          <div>
            <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#4C8EC4]">
              <PawPrint className="h-4 w-4 text-pink-deep" />
              Collectible puppy stickers
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
              Things only Dabbi would do!
            </h2>
            <p className="mt-2.5 text-base font-bold text-cocoa/80 sm:text-lg">
              Tap any sticker for a diary note — or click Dabbi to make him roll over!
            </p>
          </div>

          <DabbiMascot
            pose="rollover"
            className="h-28 w-32 shrink-0"
            rollOnClick
            hoverNote="Click to roll over!"
            caption="tap for a roll!"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {DABBI_MEMORIES.map((item, idx) => (
            <FlipStickerCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* Matching pair of featured bonus stickers */}
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-7 md:grid-cols-2">
          {DABBI_BONUS_MEMORIES.map((item, idx) => (
            <FlipStickerCard
              key={item.id}
              item={item}
              index={DABBI_MEMORIES.length + idx}
            />
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#D9EEFF" />
      </div>
    </section>
  )
}
