import { motion } from 'framer-motion'
import { HERO_PHOTO } from '../data/dabbi'
import { DabbiPhoto } from './DabbiPhoto'
import { DabbiMascot } from './DabbiMascot'
import {
  BoneDoodle,
  CloudDoodle,
  CollarTag,
  DaisyDoodle,
  PawPrint,
  ScallopEdge,
  SparkleStar,
  TinyHeartDoodle,
} from './Doodles'

export function HeroSection() {
  const heroPhoto = HERO_PHOTO

  const scrollToMeet = () => {
    document.getElementById('meet-dabbi')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      className="polka-white relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFDDE5] via-[#FFF0B5] to-[#D9EEFF] px-6 pt-12 pb-22 sm:px-10 sm:pt-16 sm:pb-24"
    >
      {/* Cute fluffy pastel sky clouds */}
      <CloudDoodle className="float-cute pointer-events-none absolute top-8 left-[-16px] w-32 opacity-90 sm:left-6 sm:w-44" />
      <CloudDoodle
        className="float-cute pointer-events-none absolute top-14 right-[-12px] w-28 opacity-85 sm:right-10 sm:w-40"
        color="#FFFDF8"
      />
      <CloudDoodle className="pointer-events-none absolute bottom-14 left-6 hidden w-36 opacity-75 lg:block" />

      {/* Scattered playful floating dog doodles, stars, hearts & flowers */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], rotate: [-12, -4, -12] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-28 left-[12%] hidden sm:block"
      >
        <BoneDoodle className="h-7 w-14" fill="#FFFFFF" stroke="#59454A" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0], rotate: [10, 18, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none absolute right-[10%] bottom-24 hidden sm:block"
      >
        <BoneDoodle className="h-7 w-14" fill="#FFDDE5" stroke="#59454A" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[22%] left-[44%] hidden md:block"
      >
        <SparkleStar className="h-6 w-6" color="#F49BB2" />
      </motion.div>

      <PawPrint className="pointer-events-none absolute bottom-20 left-[18%] hidden h-8 w-8 -rotate-12 text-[#F49BB2]/45 md:block" />
      <PawPrint className="pointer-events-none absolute top-[38%] right-[6%] hidden h-7 w-7 rotate-16 text-[#A78FE8]/45 md:block" />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
        {/* Left: Big bubbly storybook greeting */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.span
            initial={{ opacity: 0, scale: 0.88, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="die-cut-sm inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-hand text-2xl leading-none font-bold text-cocoa"
          >
            <PawPrint className="h-4.5 w-4.5 text-pink-deep" />
            also known as Dabbu
            <TinyHeartDoodle className="h-4 w-4" color="#F49BB2" filled />
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-4 font-display text-[clamp(2.85rem,7.2vw,4.9rem)] leading-[1.02] font-bold tracking-tight text-cocoa drop-shadow-[0_3px_0_rgba(255,255,255,0.9)]"
          >
            Welcome to{' '}
            <span className="inline-block text-[#D8698A] drop-shadow-[0_3px_0_#FFFFFF]">
              Dabbi&apos;s
            </span>{' '}
            little world!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-4 max-w-[36ch] text-lg font-bold leading-relaxed text-cocoa/85 sm:text-xl"
          >
            Small enough to fit in your arms, big enough to fill your entire heart.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={scrollToMeet}
              className="kawaii-btn inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F48CA8] px-8 py-4 font-display text-lg font-semibold text-white hover:bg-[#EE7A99]"
            >
              <span>Come meet Dabbi!</span>
              <PawPrint className="hover-wag h-5 w-5 text-butter" />
            </button>

            <DabbiMascot
              pose="hearts"
              className="h-22 w-24 shrink-0"
              rollOnClick
              hoverNote="Tap me to roll over!"
            />
          </motion.div>

          {/* Cute quick-jump pastel sticker pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            <a
              href="#treats"
              className="die-cut-sm rounded-full bg-butter px-3.5 py-1 text-xs font-extrabold text-cocoa transition hover:-translate-y-0.5"
            >
              Treat bowl
            </a>
            <a
              href="#album"
              className="die-cut-sm rounded-full bg-sky px-3.5 py-1 text-xs font-extrabold text-cocoa transition hover:-translate-y-0.5"
            >
              Photo album
            </a>
            <a
              href="#quiz"
              className="die-cut-sm rounded-full bg-lavender px-3.5 py-1 text-xs font-extrabold text-cocoa transition hover:-translate-y-0.5"
            >
              Puppy quiz
            </a>
            <a
              href="#midnight"
              className="die-cut-sm rounded-full bg-mint px-3.5 py-1 text-xs font-extrabold text-cocoa transition hover:-translate-y-0.5"
            >
              Midnight door
            </a>
          </motion.div>
        </div>

        {/* Right: Large organic blob-framed authentic Dabbi photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.18 }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px]"
        >
          {/* Colourful offset backing blob */}
          <div
            aria-hidden="true"
            className="blob-frame-alt absolute -inset-3 rotate-6 bg-white/80 shadow-lg"
          />

          {/* Main organic frame holding Dabbi's real photograph */}
          <div className="blob-frame relative border-[8px] border-white bg-white shadow-[0_14px_0_rgba(89,69,74,0.12),0_26px_46px_-14px_rgba(89,69,74,0.28)]">
            <DabbiPhoto
              photo={heroPhoto}
              eager
              roundedClass="blob-frame"
              className="aspect-square w-full"
            />
          </div>

          {/* Cute daisies, hearts & stars hugging his frame */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [0, 12, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-5 -left-4 z-20"
          >
            <DaisyDoodle className="h-14 w-14 drop-shadow-sm" petalColor="#FFFFFF" centerColor="#FFD966" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-6 -right-5 z-20"
          >
            <DaisyDoodle className="h-11 w-11 drop-shadow-sm" petalColor="#FFE4EC" centerColor="#FFD966" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -6, 0], rotate: [-12, -4, -12] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="die-cut-sm absolute -bottom-3 left-2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-pink"
          >
            <TinyHeartDoodle className="h-6 w-6" color="#E86D8E" filled />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="absolute bottom-14 -left-7 z-20"
          >
            <SparkleStar className="h-7 w-7" color="#F2C14E" />
          </motion.div>

          {/* Hanging golden dog-collar tag */}
          <div className="absolute -right-2 -bottom-4 z-20 rotate-6">
            <CollarTag label="goodest boy" />
          </div>
        </motion.div>
      </div>

      {/* Wavy scalloped cut into Mint section */}
      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#DDF3E5" />
      </div>
    </section>
  )
}
