import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Film, Play, Sparkles, X } from 'lucide-react'
import { DABBI_PHOTOS } from '../data/dabbi'
import { DabbiPhoto } from './DabbiPhoto'
import { DabbiMascot } from './DabbiMascot'
import {
  BoneDoodle,
  DaisyDoodle,
  PawPrint,
  ScallopEdge,
  SparkleStar,
  TinyHeartDoodle,
  WashiTape,
} from './Doodles'

const NEW_VIDEOS = [
  {
    src: '/videos/dabbi-v50.mp4',
    title: 'Newest little clip I',
    tag: 'Just added',
    rot: -2.2,
    tape: 'blush' as const,
  },
  {
    src: '/videos/dabbi-v51.mp4',
    title: 'Newest little clip II',
    tag: 'Just added',
    rot: 1.8,
    tape: 'lavender' as const,
  },
  {
    src: '/videos/dabbi-v52.mp4',
    title: 'Newest little clip III',
    tag: 'Just added',
    rot: -1.4,
    tape: 'sage' as const,
  },
]

export function BabyDabbiSpotlight() {
  const babyPhoto = DABBI_PHOTOS.find((p) => p.src === '/images/dabbi-128.jpeg') ?? {
    id: 'dabbi-128',
    slotKey: 'dabbi-128',
    src: '/images/dabbi-128.jpeg',
    alt: 'Baby puppy Dabbi with huge black ears and a happy pink tongue surrounded by orange flowers',
    caption: 'Baby Dabbi in the flowers',
    note: 'Look at those giant ears, tiny happy tongue, and chunky spotted puppy paws!',
    tag: 'portrait' as const,
    objectPosition: 'center top',
    rotation: -1.5,
    tapeColor: 'blush' as const,
  }

  const [activeVideo, setActiveVideo] = useState<(typeof NEW_VIDEOS)[number] | null>(null)

  return (
    <section
      id="baby-dabbi"
      className="polka-white relative overflow-hidden bg-butter px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <DaisyDoodle className="float-cute pointer-events-none absolute top-10 left-6 hidden h-14 w-14 opacity-90 md:block" />
      <BoneDoodle
        className="pointer-events-none absolute top-16 right-8 hidden w-14 rotate-12 opacity-75 md:block"
        fill="#FFFFFF"
      />
      <SparkleStar
        className="pointer-events-none absolute bottom-16 left-10 hidden h-7 w-7 md:block"
        color="#F49BB2"
      />

      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#D99A26]">
            <Sparkles className="h-4 w-4 text-pink-deep" />
            Once upon a puppy
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
            Baby Dabbi &amp; new little clips!
          </h2>
          <p className="mt-2.5 text-base font-bold text-cocoa/80 sm:text-lg">
            Those giant ears, chunky spotted puppy paws, happy little tongue &amp; bright orange flowers — plus 3 brand-new video memories.
          </p>
        </div>

        {/* Featured spotlight row: giant uncropped baby portrait + 3 new video clips */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Left: Baby Dabbi in an ornate arched floral storybook frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -1.2 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            className="relative mx-auto w-full max-w-[355px]"
          >
            <WashiTape
              color="blush"
              className="absolute -top-3.5 left-1/2 z-20 h-6 w-26 -translate-x-1/2 -rotate-2"
            />
            <div className="die-cut rounded-t-full rounded-b-[2rem] bg-white p-3.5 pb-6">
              <DabbiPhoto
                photo={{ ...babyPhoto, objectPosition: 'center top' }}
                roundedClass="rounded-t-full rounded-b-[1.3rem]"
                className="aspect-[3/4] w-full"
              />
              <p className="mt-3.5 text-center font-hand text-[1.75rem] leading-none font-bold text-cocoa">
                Our flower-garden baby boy!
              </p>
            </div>

            <DaisyDoodle
              className="float-cute pointer-events-none absolute -top-3 -right-4 h-12 w-12 drop-shadow-sm"
              petalColor="#FFE4EC"
            />
            <div className="die-cut-sm absolute -bottom-4 -left-4 flex h-12 w-12 -rotate-12 items-center justify-center rounded-full bg-pink">
              <TinyHeartDoodle className="h-6 w-6" color="#D8698A" filled />
            </div>
          </motion.div>

          {/* Right: 3 newly added playable video clips + tiny mascot */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <DabbiMascot
                pose="hearts"
                className="h-20 w-22 shrink-0"
                rollOnClick
                hoverNote="Tap for a happy roll!"
              />
              <div>
                <h3 className="font-display text-2xl font-bold text-cocoa">
                  Freshly added video moments
                </h3>
                <p className="text-sm font-semibold text-cocoa-soft">
                  Tap any Polaroid clip below to watch Dabbi move &amp; play!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {NEW_VIDEOS.map((vid) => (
                <motion.figure
                  key={vid.src}
                  initial={{ opacity: 0, y: 16, rotate: vid.rot }}
                  whileInView={{ opacity: 1, y: 0, rotate: vid.rot }}
                  whileHover={{ rotate: 0, y: -5, scale: 1.03 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4 }}
                  className="group relative mx-auto w-full max-w-[240px]"
                >
                  <WashiTape
                    color={vid.tape}
                    className="absolute -top-3 left-1/2 z-20 h-5 w-18 -translate-x-1/2 rotate-1"
                  />
                  <div className="kawaii-polaroid rounded-[1.35rem] p-2.5 pb-4">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      aria-label={`Play ${vid.title}`}
                      className="relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[0.95rem] bg-cocoa/10"
                    >
                      <video
                        src={`${vid.src}#t=0.4`}
                        preload="metadata"
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-cocoa/20 transition group-hover:bg-cocoa/30">
                        <span className="die-cut-sm flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#D8698A] transition duration-300 group-hover:scale-112">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </span>
                    </button>
                    <figcaption className="mt-2.5 px-1">
                      <p className="font-hand text-xl leading-tight font-bold text-cocoa">
                        {vid.title}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-lavender px-2 py-0.5 text-[10px] font-extrabold text-cocoa">
                        <Film className="h-3 w-3 text-[#7C60CE]" />
                        {vid.tag}
                      </span>
                    </figcaption>
                  </div>
                </motion.figure>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-2xl border-2 border-dashed border-cocoa/18 bg-white/75 px-4 py-3 text-sm font-bold text-cocoa">
              <PawPrint className="h-4 w-4 shrink-0 text-pink-deep" />
              <span>
                All 135 photos &amp; 57 videos are waiting in the album right below!
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick inline video player modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/60 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeVideo.title}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="die-cut relative w-full max-w-2xl rounded-[2rem] bg-cream p-4 pb-5 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="kawaii-btn absolute -top-3.5 -right-3.5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-pink text-cocoa"
              >
                <X className="h-5 w-5" />
              </button>
              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="max-h-[68vh] w-full rounded-[1.3rem] bg-black object-contain"
              />
              <p className="mt-3 text-center font-hand text-3xl font-bold text-cocoa">
                {activeVideo.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#E8DFFF" />
      </div>
    </section>
  )
}
