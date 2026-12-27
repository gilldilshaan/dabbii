import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DoorOpen } from 'lucide-react'
import { DabbiMascot } from './DabbiMascot'
import { CloudDoodle, PawPrint, ScallopEdge, SparkleStar } from './Doodles'

const STARS = [
  { top: '12%', left: '10%', size: 'w-4 h-4', delay: 0 },
  { top: '16%', left: '84%', size: 'w-4.5 h-4.5', delay: 0.7 },
  { top: '34%', left: '22%', size: 'w-3 h-3', delay: 1.4 },
  { top: '22%', left: '48%', size: 'w-3.5 h-3.5', delay: 0.3 },
  { top: '46%', left: '88%', size: 'w-3.5 h-3.5', delay: 1.1 },
  { top: '62%', left: '12%', size: 'w-3 h-3', delay: 1.9 },
]

const DOOR_PAWS = [
  { x: 46, y: 88, rot: -12, delay: 0.25 },
  { x: 54, y: 76, rot: 14, delay: 0.45 },
  { x: 44, y: 64, rot: -10, delay: 0.65 },
  { x: 53, y: 52, rot: 12, delay: 0.85 },
  { x: 45, y: 40, rot: -8, delay: 1.05 },
]

export function MidnightDoor() {
  const [doorOpen, setDoorOpen] = useState(false)

  return (
    <section
      id="midnight"
      className="relative overflow-hidden bg-gradient-to-b from-[#615CA8] via-[#545099] to-[#484487] px-6 pt-16 pb-24 text-white sm:px-10 sm:pt-20 sm:pb-26"
    >
      {/* Dreamy pastel twilight clouds */}
      <CloudDoodle
        className="float-cute pointer-events-none absolute top-10 left-[-20px] w-36 opacity-22 sm:left-8 sm:w-48"
        color="#E8DFFF"
      />
      <CloudDoodle
        className="pointer-events-none absolute right-[-16px] bottom-16 w-40 opacity-18 sm:right-12 sm:w-52"
        color="#D9EEFF"
      />

      {/* Twinkling storybook stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STARS.map((star, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.2, 0.9] }}
            transition={{
              duration: 3.4,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ position: 'absolute', top: star.top, left: star.left }}
          >
            <SparkleStar className={star.size} color="#FFF0B5" />
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
        {/* Left: Playful fairytale story */}
        <div>
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-butter px-4 py-1 font-hand text-2xl leading-none font-bold text-cocoa">
            <PawPrint className="h-4 w-4 text-[#7C60CE]" />
            Dreamy bedtime chapter
          </span>

          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_3px_0_rgba(62,60,115,0.45)] sm:text-5xl">
            Midnight adventures
          </h2>

          <div className="mt-4 space-y-3 text-lg font-semibold leading-relaxed text-[#F2ECFF]">
            <p>
              He never really understood bedtime. There was always one more
              adventure waiting outside.
            </p>
            <p>
              A little whining in his owner&apos;s room, a tiny hopeful stare,
              and one very clear message:
            </p>
          </div>

          <blockquote className="mt-5 rounded-[1.6rem] border-3 border-white/75 bg-white/16 px-5 py-4 font-hand text-[1.75rem] leading-snug font-bold text-butter shadow-md backdrop-blur-xs">
            &ldquo;Ummm… can someone open the door? Dabbi wants to go outside!&rdquo;
          </blockquote>

          {/* Cute recurring Dabbi mascot companions: standing by the door & sleeping under the moon */}
          <div className="mt-5 flex flex-wrap items-end gap-5">
            <DabbiMascot
              pose="door"
              className="h-24 w-28"
              clickNote="Just five minutes outside… please?"
              caption="by the door"
            />
            <DabbiMascot
              pose="moon"
              className="h-24 w-28"
              clickNote="Fine… maybe a quick neeni under the moon!"
              caption="sleepy Dabbu"
            />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setDoorOpen((open) => !open)}
              className="kawaii-btn inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-butter px-7 py-4 font-display text-lg font-bold text-cocoa hover:bg-[#FFE893]"
            >
              <DoorOpen className="h-5 w-5 text-[#7C60CE]" />
              <span>
                {doorOpen ? 'Close the door gently' : 'Open the door for Dabbi'}
              </span>
            </button>

            {doorOpen && (
              <motion.span
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-hand text-2xl font-bold text-pink"
              >
                paw prints headed outside!
              </motion.span>
            )}
          </div>
        </div>

        {/* Right: Dreamy lavender-and-butter storybook door */}
        <div className="relative mx-auto flex w-full max-w-[330px] flex-col items-center">
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-2 h-14 w-14 self-end drop-shadow-[0_0_20px_rgba(255,240,181,0.75)]"
          >
            <path
              d="M42 40.5A15.5 15.5 0 0123.5 16a16 16 0 1018.5 24.5z"
              fill="#FFF0B5"
            />
          </motion.svg>

          <div
            className="relative h-[290px] w-[205px] rounded-t-[2.2rem] border-[9px] border-white bg-[#3E3C73] shadow-[0_14px_0_rgba(62,60,115,0.45),0_26px_44px_rgba(32,29,64,0.42)]"
            style={{ perspective: '900px' }}
          >
            {/* Starry mint & lavender garden behind door */}
            <div className="absolute inset-0 overflow-hidden rounded-t-[1.6rem] bg-gradient-to-b from-[#494F92] via-[#6678B8] to-[#98D6BF]">
              <motion.div
                animate={{ opacity: doorOpen ? 1 : 0.2 }}
                transition={{ duration: 0.55 }}
                className="absolute inset-0"
              >
                <span className="absolute top-6 left-7 h-2 w-2 rounded-full bg-butter" />
                <span className="absolute top-12 right-7 h-2.5 w-2.5 rounded-full bg-pink" />
                <span className="absolute top-20 left-14 h-1.5 w-1.5 rounded-full bg-white" />
                <span className="absolute top-24 right-11 h-2 w-2 rounded-full bg-butter" />
                <div className="absolute right-0 bottom-0 left-0 h-26 rounded-t-[55%] bg-[#6BB595]" />
                <div className="absolute -right-6 bottom-0 left-6 h-16 rounded-t-[60%] bg-[#85CAA9]" />
                <div className="absolute bottom-0 left-1/2 h-24 w-16 -translate-x-1/2 bg-gradient-to-t from-cream/75 to-transparent [clip-path:polygon(35%_0%,65%_0%,100%_100%,0%_100%)]" />
              </motion.div>

              <AnimatePresence>
                {doorOpen &&
                  DOOR_PAWS.map((paw, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.3, y: 6 }}
                      animate={{ opacity: [0, 1, 0.8], scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.4 }}
                      transition={{ delay: paw.delay, duration: 0.45 }}
                      style={{
                        position: 'absolute',
                        left: `${paw.x}%`,
                        top: `${paw.y}%`,
                        rotate: paw.rot,
                      }}
                      className="-translate-x-1/2"
                    >
                      <PawPrint className="h-5 w-5 text-butter drop-shadow-[0_0_8px_rgba(255,240,181,0.9)]" />
                    </motion.span>
                  ))}
              </AnimatePresence>
            </div>

            {/* Glowing light strip under closed door */}
            <motion.div
              animate={{ opacity: doorOpen ? 0 : 0.9 }}
              className="pointer-events-none absolute -bottom-2.5 left-1/2 h-3 w-[108%] -translate-x-1/2 rounded-full bg-butter/65 blur-md"
            />

            {/* Cute swinging pastel door */}
            <motion.button
              type="button"
              onClick={() => setDoorOpen((open) => !open)}
              aria-label={doorOpen ? 'Close door' : 'Open the door for Dabbi'}
              animate={{ rotateY: doorOpen ? -68 : 0 }}
              transition={{ type: 'spring', stiffness: 110, damping: 16 }}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0 cursor-pointer rounded-t-[1.5rem] border-r-3 border-[#F49BB2]/50 bg-gradient-to-br from-[#FFE5EC] via-[#FFD3DF] to-[#F7B5C8] p-3.5"
            >
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="flex h-[45%] items-center justify-center rounded-xl border-3 border-white/80 bg-white/40">
                  <PawPrint className="h-8 w-8 text-white/90" />
                </div>
                <div className="h-[45%] rounded-xl border-3 border-white/80 bg-white/40" />
              </div>
              <span
                aria-hidden="true"
                className="absolute top-[52%] right-3 h-5 w-5 -translate-y-1/2 rounded-full border-3 border-white bg-butter shadow-md"
              />
            </motion.button>

            <AnimatePresence>
              {doorOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.9 }}
                  transition={{ delay: 0.52, duration: 0.35 }}
                  className="die-cut-sm pointer-events-none absolute -top-8 -left-10 z-20 rounded-2xl bg-white px-4 py-2 font-hand text-xl leading-tight font-bold text-cocoa sm:-left-16"
                >
                  Finally! Night adventures await!
                  <span
                    aria-hidden="true"
                    className="absolute right-5 -bottom-1.5 h-3 w-3 rotate-45 bg-white"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="h-5 w-[264px] rounded-full bg-white/25 shadow-sm" />
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border-2 border-white/60 bg-white/18 px-4 py-1.5 text-xs font-extrabold text-white backdrop-blur-xs">
            <PawPrint className="h-3.5 w-3.5 text-butter" />
            <span>
              {doorOpen
                ? 'Tiny paws exploring under the moon!'
                : 'Tap the door or button to let Dabbi out'}
            </span>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFFAF0" />
      </div>
    </section>
  )
}
