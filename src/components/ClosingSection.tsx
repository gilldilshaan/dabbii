import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { CLOSING_PHOTO } from '../data/dabbi'
import { DabbiPhoto } from './DabbiPhoto'
import { DabbiMascot } from './DabbiMascot'
import {
  BoneDoodle,
  CollarTag,
  DaisyDoodle,
  PawPrint,
  SparkleStar,
  TinyHeartDoodle,
} from './Doodles'

export function ClosingSection() {
  const closingPhoto = CLOSING_PHOTO

  return (
    <footer
      id="forever"
      className="polka-white relative overflow-hidden bg-gradient-to-b from-[#FFDDE5] via-[#E8DFFF] to-[#FFFAF0] px-6 pt-16 pb-16 sm:px-10 sm:pt-20 sm:pb-18"
    >
      <BoneDoodle
        className="pointer-events-none absolute top-16 left-[10%] hidden w-14 -rotate-12 opacity-75 md:block"
        fill="#FFFFFF"
      />
      <BoneDoodle
        className="pointer-events-none absolute top-20 right-[10%] hidden w-14 rotate-12 opacity-75 md:block"
        fill="#FFF0B5"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Big storybook finale frame surrounded by flowers, hearts & stars */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          className="relative mx-auto w-fit"
        >
          <div
            aria-hidden="true"
            className="blob-frame-alt absolute -inset-3 rotate-6 bg-white/75 shadow-md"
          />
          <div className="blob-frame relative border-[8px] border-white bg-white shadow-[0_14px_0_rgba(89,69,74,0.12),0_24px_40px_-14px_rgba(89,69,74,0.24)]">
            <DabbiPhoto
              photo={closingPhoto}
              roundedClass="blob-frame"
              className="aspect-square w-[250px] sm:w-[290px]"
            />
          </div>

          <DaisyDoodle className="float-cute pointer-events-none absolute -top-5 -left-6 h-14 w-14 drop-shadow-sm" />
          <DaisyDoodle
            className="float-cute pointer-events-none absolute top-8 -right-6 h-12 w-12 drop-shadow-sm"
            petalColor="#FFF0B5"
          />
          <SparkleStar
            className="pointer-events-none absolute bottom-12 -left-8 h-7 w-7"
            color="#F2C14E"
          />
          <div className="die-cut-sm absolute -bottom-3 left-3 flex h-11 w-11 -rotate-12 items-center justify-center rounded-full bg-pink">
            <TinyHeartDoodle className="h-5.5 w-5.5" color="#D8698A" filled />
          </div>
          <div className="absolute -right-5 -bottom-4 z-20 rotate-6">
            <CollarTag label="forever loved" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-10 max-w-xl"
        >
          <p className="font-hand text-3xl font-bold text-[#D8698A] sm:text-4xl">
            To my favourite little boy,
          </p>

          <div className="mt-4 space-y-4 font-display text-xl font-medium leading-relaxed text-cocoa sm:text-[1.45rem]">
            <p>
              Thank you for every little adventure, every silly moment, every
              chicken-loving day and every midnight request to open the door.
            </p>
            <p>You made ordinary days special just by being there.</p>
            <p>You&apos;ll always be my little Dabbi.</p>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2.5 font-hand text-4xl font-bold text-[#D8698A] sm:text-5xl">
            <span>All my love, forever. ♡</span>
            <PawPrint className="h-7 w-7 text-pink-deep" />
          </p>

          <div className="mt-4 flex justify-center">
            <span className="die-cut-sm inline-flex items-center gap-2 rounded-full bg-cream/95 px-5 py-1.5 font-hand text-2xl leading-none font-bold text-cocoa">
              <TinyHeartDoodle className="h-4 w-4" color="#F48CA8" filled />
              Always remembered · 19 November 2026
            </span>
          </div>

          <div className="mt-5 flex justify-center">
            <DabbiMascot
              pose="hearts"
              className="h-24 w-28"
              rollOnClick
              hoverNote="Forever our boy!"
            />
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t-2 border-dashed border-cocoa/15 pt-7">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="kawaii-btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-cocoa"
          >
            <ArrowUp className="h-4 w-4 text-pink-deep" />
            Back to the start!
          </button>

          <p className="flex items-center gap-1.5 text-xs font-extrabold text-cocoa-soft">
            <span>Made with all our love for Japji, Dabbi&apos;s favourite human</span>
            <TinyHeartDoodle className="h-3.5 w-3.5" color="#F48CA8" filled />
          </p>
        </div>
      </div>
    </footer>
  )
}
