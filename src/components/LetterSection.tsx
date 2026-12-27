import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MailOpen } from 'lucide-react'
import { DABBI_LETTER_PARAGRAPHS } from '../data/dabbi'
import { DabbiMascot } from './DabbiMascot'
import { DaisyDoodle, PawPrint, ScallopEdge, TinyHeartDoodle } from './Doodles'

export function LetterSection() {
  const [opened, setOpened] = useState(false)

  return (
    <section
      id="letter"
      className="polka-soft relative overflow-hidden bg-cream px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <DaisyDoodle className="pointer-events-none absolute top-10 left-8 hidden h-12 w-12 opacity-80 md:block" />
      <DaisyDoodle
        className="pointer-events-none absolute right-8 bottom-16 hidden h-14 w-14 opacity-80 md:block"
        petalColor="#FFE4EC"
      />

      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-pink px-4 py-1 font-hand text-2xl leading-none font-bold text-cocoa">
            <TinyHeartDoodle className="h-4 w-4" color="#D8698A" filled />
            Sealed with tiny paws
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
            If Dabbi could tell you one more thing&hellip;
          </h2>
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ duration: 0.4 }}
                className="mx-auto max-w-md"
              >
                {/* Cute pastel airmail envelope */}
                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className="airmail-border group relative block w-full cursor-pointer rounded-[2rem] p-3 shadow-[0_12px_0_rgba(89,69,74,0.1),0_22px_40px_-14px_rgba(89,69,74,0.22)] transition duration-300 hover:-translate-y-2 hover:rotate-[0.6deg]"
                >
                  <div className="relative overflow-hidden rounded-[1.5rem] bg-[#FFF8FB] px-6 pt-12 pb-9 text-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-pink [clip-path:polygon(0_0,100%_0,50%_100%)]"
                    />

                    {/* Cute postage stamp */}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 z-10 flex h-11 w-10 rotate-6 flex-col items-center justify-center rounded-md border-2 border-dashed border-cocoa/25 bg-butter shadow-2xs"
                    >
                      <PawPrint className="h-4.5 w-4.5 text-cocoa/75" />
                      <span className="text-[8px] font-extrabold text-cocoa/70">LOVE</span>
                    </span>

                    {/* Puffy pink wax seal */}
                    <div className="puffy-seal relative z-10 mx-auto mt-10 flex h-18 w-18 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-112">
                      <PawPrint className="h-8 w-8 text-white" />
                    </div>

                    <p className="relative z-10 mt-5 font-hand text-3xl leading-none font-bold text-cocoa">
                      For Dabbi&apos;s favourite human
                    </p>
                    <p className="relative z-10 mt-1.5 text-xs font-extrabold text-cocoa-soft">
                      Tap to open your love letter
                    </p>

                    <span className="kawaii-btn relative z-10 mt-5 inline-flex items-center gap-2 rounded-full bg-[#F48CA8] px-6 py-3 font-display text-base font-semibold text-white">
                      <MailOpen className="h-4.5 w-4.5" />
                      Open the letter!
                    </span>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 24, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: -0.4 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.55 }}
                className="diary-paper relative rounded-[2rem] border-4 border-white px-7 py-9 pl-12 sm:px-12 sm:py-11 sm:pl-16"
              >
                <div
                  aria-hidden="true"
                  className="die-cut-sm mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-pink"
                >
                  <TinyHeartDoodle className="h-6 w-6" color="#D8698A" filled />
                </div>

                <p className="font-hand text-3xl font-bold text-cocoa sm:text-4xl">
                  My dearest favourite human,
                </p>

                <div className="mt-4 space-y-4 font-sans text-[1.03rem] font-semibold leading-[1.85] text-cocoa/90 sm:text-[1.08rem]">
                  {DABBI_LETTER_PARAGRAPHS.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.08 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t-2 border-dashed border-cocoa/15 pt-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-hand text-2xl font-bold text-cocoa-soft">
                      Always your tiny explorer,
                    </p>
                    <p className="mt-0.5 flex items-center gap-2 font-hand text-4xl font-bold text-[#D8698A]">
                      Dabbi (Dabbu)
                      <PawPrint className="h-6 w-6 text-pink-deep" />
                    </p>
                    <button
                      type="button"
                      onClick={() => setOpened(false)}
                      className="kawaii-btn mt-4 cursor-pointer rounded-full bg-lavender px-4 py-2 text-xs font-extrabold text-cocoa"
                    >
                      Fold back in envelope
                    </button>
                  </div>

                  {/* Small illustrated Dabbi surrounded by hearts tucked in the corner */}
                  <DabbiMascot
                    pose="hearts"
                    className="h-26 w-28 shrink-0 self-end"
                    rollOnClick
                    hoverNote="Love you forever!"
                  />
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFF0B5" />
      </div>
    </section>
  )
}
