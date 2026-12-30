import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, ChevronLeft, ChevronRight, Film, Play, X } from 'lucide-react'
import { DABBI_PHOTOS } from '../data/dabbi'
import { DabbiPhoto } from './DabbiPhoto'
import { DabbiMascot, type DabbiPose } from './DabbiMascot'
import {
  BoneDoodle,
  DaisyDoodle,
  PawPrint,
  ScallopEdge,
  TinyHeartDoodle,
  WashiTape,
} from './Doodles'

interface StoryChapter {
  id: string
  chapterLabel: string
  title: string
  subtitle: string
  paragraphs: string[]
  marginNote: string
  photoSrc: string
  objectPosition: string
  mascotPose: DabbiPose
  cardBg: string
  pillBg: string
  tape: 'blush' | 'sage' | 'lavender' | 'peach'
}

const CHAPTERS: StoryChapter[] = [
  {
    id: 'puppy',
    chapterLabel: 'Chapter 1',
    title: 'The Flower-Garden Puppy',
    subtitle: 'Big ears, chunky paws, instant love',
    paragraphs: [
      'From the very beginning, Dabbi looked like a tiny storybook drawing come to life — snowy white coat speckled with little black spots, a bold dark patch over one eye, and upright black ears far too big for his small face.',
      'Even when he was little enough to sit comfortably beside everyone’s feet, his personality filled the whole courtyard. One happy grin with his tiny pink tongue out, and everyone was completely his.',
    ],
    marginNote: 'also proudly answered to Dabbu!',
    photoSrc: '/images/dabbi-128.jpeg',
    objectPosition: 'center top',
    mascotPose: 'hearts',
    cardBg: 'bg-[#FFF5F8]',
    pillBg: 'bg-pink',
    tape: 'blush',
  },
  {
    id: 'food',
    chapterLabel: 'Chapter 2',
    title: 'The Great Roti Refusal',
    subtitle: 'A tiny dog with a royal menu',
    paragraphs: [
      'Dabbi took food very seriously. Chicken was pure happiness. Bread, pizza, burgers, paneer, cakes, ladoo, barfi, and basically every sweet in sight got an immediate five-star review.',
      'Plain roti? Strictly rejected, every single time. And whenever he was truly hungry, he didn’t bark or fuss — he quietly walked near the kitchen doorway and gave Mumma his gentlest, most convincing stare until snacks arrived.',
    ],
    marginNote: 'chicken = yes · roti = never!',
    photoSrc: '/images/dabbi-111.jpeg',
    objectPosition: 'center 35%',
    mascotPose: 'chicken',
    cardBg: 'bg-[#FFF8E6]',
    pillBg: 'bg-butter',
    tape: 'peach',
  },
  {
    id: 'neeni',
    chapterLabel: 'Chapter 3',
    title: 'The Sunbeam & Neeni Club',
    subtitle: 'Rug throne & legs in the air',
    paragraphs: [
      'Nobody appreciated a warm patch of sunlight quite like Dabbi. Once he found his favourite sunbeam — or settled onto his very own special rug — neeni officially began.',
      'When he felt completely safe and happy, he slept belly-up with zero dignity and maximum sweetness: big black ears flopped out, little spotted paws floating straight up in the air, ready to roll over at a moment’s notice.',
    ],
    marginNote: 'peak comfort level: 100/10',
    photoSrc: '/images/dabbi-05.jpeg',
    objectPosition: 'center 50%',
    mascotPose: 'moon',
    cardBg: 'bg-[#F0FAF3]',
    pillBg: 'bg-mint',
    tape: 'sage',
  },
  {
    id: 'bath',
    chapterLabel: 'Chapter 4',
    title: 'The Bath-Time Great Escape',
    subtitle: 'Quiet gentleman → mitti champion',
    paragraphs: [
      'Dabbi had a three-step shower routine that made the whole house laugh. Step one: hate the idea of a shower completely. Step two: the second water touched him, suddenly stand completely still and quiet like the politest little boy.',
      'Step three: the moment the bath ended, shake water everywhere, sprint straight out to the grass or mitti, and roll right away in it — undoing the entire shower in three glorious seconds.',
    ],
    marginNote: 'bath time: undone with joy!',
    photoSrc: '/images/dabbi-14.jpeg',
    objectPosition: 'center 30%',
    mascotPose: 'rollover',
    cardBg: 'bg-[#EEF7FF]',
    pillBg: 'bg-sky',
    tape: 'lavender',
  },
  {
    id: 'papa',
    chapterLabel: 'Chapter 5',
    title: '“Dabbu, Papa Aa Gaye!”',
    subtitle: 'The fastest welcome committee',
    paragraphs: [
      'There were three magic words that turned a sleepy little Dabbi into an instant whirlwind: “Dabbu, papa aa gaye!”',
      'He would jump right up, sprint straight toward Papa, leap playfully right onto him, chase behind him across the courtyard, and happily tang Papa by nipping at his feet — every single welcome filled with pure joy.',
    ],
    marginNote: 'Papa’s feet: never safe!',
    photoSrc: '/images/dabbi-124.jpeg',
    objectPosition: 'center 45%',
    mascotPose: 'door',
    cardBg: 'bg-[#FFF3E8]',
    pillBg: 'bg-[#FFE5CE]',
    tape: 'peach',
  },
  {
    id: 'japji',
    chapterLabel: 'Chapter 6',
    title: 'Always Beside Japji',
    subtitle: 'Midnight requests & forever love',
    paragraphs: [
      'For all his little adventures outside and funny whining requests in Japji’s room to open the door at night, Dabbi’s heart always knew where home was. It was right beside Japji.',
      'Whether curled inside her arm on the floor, resting his chin on her knee, posing proudly in a framed family portrait, or touching forehead to forehead — small paws truly leave the biggest footprints. Always remembered · 18 November 2026.',
    ],
    marginNote: 'his safest place, always ♡',
    photoSrc: '/images/dabbi-135.jpeg',
    objectPosition: 'center 30%',
    mascotPose: 'rug',
    cardBg: 'bg-[#FFF6FA]',
    pillBg: 'bg-pink',
    tape: 'blush',
  },
]

const LATEST_CLIPS = [
  {
    src: '/videos/dabbi-v53.mp4',
    title: 'Fresh clip I',
    rot: -2,
    tape: 'blush' as const,
  },
  {
    src: '/videos/dabbi-v54.mp4',
    title: 'Fresh clip II',
    rot: 1.8,
    tape: 'sage' as const,
  },
  {
    src: '/videos/dabbi-v55.mp4',
    title: 'Fresh clip III',
    rot: -1.5,
    tape: 'peach' as const,
  },
  {
    src: '/videos/dabbi-v56.mp4',
    title: 'Fresh clip IV',
    rot: 1.6,
    tape: 'lavender' as const,
  },
  {
    src: '/videos/dabbi-v57.mp4',
    title: 'Fresh clip V',
    rot: -1.8,
    tape: 'blush' as const,
  },
  {
    src: '/videos/dabbi-v58.mp4',
    title: 'Fresh clip VI',
    rot: 1.5,
    tape: 'sage' as const,
  },
]

export function DabbiStories() {
  const [idx, setIdx] = useState(0)
  const [playingClip, setPlayingClip] = useState<(typeof LATEST_CLIPS)[number] | null>(null)
  const chapter = CHAPTERS[idx]

  const matchedPhoto = DABBI_PHOTOS.find((p) => p.src === chapter.photoSrc) ?? {
    id: chapter.photoSrc,
    slotKey: chapter.photoSrc,
    src: chapter.photoSrc,
    alt: `Dabbi — ${chapter.title}`,
    caption: chapter.title,
    note: chapter.subtitle,
    tag: 'moment' as const,
    objectPosition: chapter.objectPosition,
    rotation: -1.5,
    tapeColor: chapter.tape,
  }

  const prev = () => setIdx((i) => (i - 1 + CHAPTERS.length) % CHAPTERS.length)
  const next = () => setIdx((i) => (i + 1) % CHAPTERS.length)

  return (
    <section
      id="stories"
      className="polka-white relative overflow-hidden bg-lavender px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <DaisyDoodle className="pointer-events-none absolute top-12 left-6 hidden h-14 w-14 opacity-85 md:block" />
      <BoneDoodle
        className="float-cute pointer-events-none absolute top-16 right-8 hidden w-14 rotate-12 opacity-75 md:block"
        fill="#FFFFFF"
      />

      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#7C60CE]">
            <BookOpen className="h-4 w-4 text-pink-deep" />
            Our little storybook
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
            Dabbi&apos;s stories
          </h2>
          <p className="mt-2.5 text-base font-bold text-cocoa/80 sm:text-lg">
            Everything we know and love about Dabbi, told as six cozy chapters — pick any chapter below!
          </p>
        </div>

        {/* Chapter pill selector */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`kawaii-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold sm:text-sm ${
                i === idx
                  ? 'bg-[#A78FE8] text-white'
                  : 'bg-white text-cocoa hover:bg-butter'
              }`}
            >
              <PawPrint className="h-3.5 w-3.5" />
              {c.chapterLabel}
            </button>
          ))}
        </div>

        {/* Open storybook page spread */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={chapter.id}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className={`die-cut relative grid items-center gap-8 rounded-[2.4rem] p-6 sm:p-9 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 ${chapter.cardBg}`}
            >
              <WashiTape
                color={chapter.tape}
                className="absolute -top-3.5 left-1/2 h-6 w-26 -translate-x-1/2 -rotate-2"
              />

              {/* Left: Matching real photo */}
              <div className="relative mx-auto w-full max-w-[330px]">
                <div className="kawaii-polaroid rounded-[1.5rem] p-3 pb-5 -rotate-1">
                  <DabbiPhoto
                    photo={{ ...matchedPhoto, objectPosition: chapter.objectPosition }}
                    roundedClass="rounded-[1.1rem]"
                    className="aspect-[3/4] w-full"
                  />
                  <p className="mt-3 text-center font-hand text-2xl leading-none font-bold text-cocoa">
                    {chapter.marginNote}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="die-cut-sm absolute -right-3 -bottom-3 flex h-10 w-10 rotate-12 items-center justify-center rounded-full bg-butter"
                >
                  <TinyHeartDoodle className="h-5 w-5" color="#E86D8E" filled />
                </span>
              </div>

              {/* Right: Storybook prose + mascot + prev/next controls */}
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold text-cocoa shadow-2xs ${chapter.pillBg}`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  {chapter.chapterLabel} of {CHAPTERS.length}
                </span>

                <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-cocoa sm:text-4xl">
                  {chapter.title}
                </h3>
                <p className="mt-1 font-hand text-2xl font-bold text-[#D8698A]">
                  {chapter.subtitle}
                </p>

                <div className="mt-4 space-y-4 text-base font-semibold leading-[1.82] text-cocoa/90 sm:text-[1.06rem]">
                  {chapter.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-cocoa/12 pt-5">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous chapter"
                      className="kawaii-btn inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-cocoa hover:bg-butter"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      className="kawaii-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F48CA8] px-5 py-2.5 font-display text-sm font-semibold text-white"
                    >
                      Next story
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <DabbiMascot
                    pose={chapter.mascotPose}
                    className="h-20 w-24 shrink-0"
                    rollOnClick
                    hoverNote="Tap for a happy roll!"
                  />
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* 6 newest video clips */}
        <div className="mt-12">
          <p className="text-center font-hand text-3xl font-bold text-cocoa">
            Plus 6 brand-new video memories just added!
          </p>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LATEST_CLIPS.map((clip) => (
              <motion.figure
                key={clip.src}
                initial={{ opacity: 0, y: 14, rotate: clip.rot }}
                whileInView={{ opacity: 1, y: 0, rotate: clip.rot }}
                whileHover={{ rotate: 0, y: -5, scale: 1.03 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38 }}
                className="group relative mx-auto w-full max-w-[260px]"
              >
                <WashiTape
                  color={clip.tape}
                  className="absolute -top-3 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rotate-1"
                />
                <div className="kawaii-polaroid rounded-[1.4rem] p-2.5 pb-4">
                  <button
                    type="button"
                    onClick={() => setPlayingClip(clip)}
                    aria-label={`Play ${clip.title}`}
                    className="relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[1rem] bg-cocoa/10"
                  >
                    <video
                      src={`${clip.src}#t=0.5`}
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
                  <figcaption className="mt-2.5 flex items-center justify-between px-1">
                    <span className="font-hand text-2xl font-bold text-cocoa">
                      {clip.title}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-butter px-2.5 py-0.5 text-[10px] font-extrabold text-cocoa">
                      <Film className="h-3 w-3" /> New
                    </span>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>

      {/* Inline video modal */}
      <AnimatePresence>
        {playingClip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/60 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setPlayingClip(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={playingClip.title}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="die-cut relative w-full max-w-2xl rounded-[2rem] bg-cream p-4 pb-5 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setPlayingClip(null)}
                aria-label="Close video"
                className="kawaii-btn absolute -top-3.5 -right-3.5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-pink text-cocoa"
              >
                <X className="h-5 w-5" />
              </button>
              <video
                src={playingClip.src}
                controls
                autoPlay
                playsInline
                className="max-h-[68vh] w-full rounded-[1.3rem] bg-black object-contain"
              />
              <p className="mt-3 text-center font-hand text-3xl font-bold text-cocoa">
                {playingClip.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFDDE5" />
      </div>
    </section>
  )
}
