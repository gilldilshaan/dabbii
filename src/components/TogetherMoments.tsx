import { motion } from 'framer-motion'
import { DABBI_PHOTOS } from '../data/dabbi'
import { DabbiPhoto } from './DabbiPhoto'
import {
  DaisyDoodle,
  PawPrint,
  ScallopEdge,
  TinyHeartDoodle,
  WashiTape,
} from './Doodles'

const TOGETHER_CARDS = [
  {
    src: '/images/dabbi-110.jpeg',
    title: 'Framed forever',
    note: 'A real framed family photograph — Dabbi standing proudly right beside Japji.',
    rot: -1.6,
    tape: 'blush' as const,
    pos: 'center 35%',
  },
  {
    src: '/images/dabbi-125.jpeg',
    title: 'Floor naps & tightest hugs',
    note: 'The coziest spot on the entire floor was curled right inside Japji’s arm.',
    rot: 1.9,
    tape: 'lavender' as const,
    pos: 'center 42%',
  },
  {
    src: '/images/dabbi-120.jpeg',
    title: 'Looking up at his person',
    note: 'Out under the night sky, those sweet eyes never left Japji for a second.',
    rot: -1.4,
    tape: 'peach' as const,
    pos: 'center 45%',
  },
  {
    src: '/images/dabbi-121.jpeg',
    title: 'Head pats by the gate',
    note: 'One soft hand on his black ears and the whole world felt peaceful.',
    rot: 1.5,
    tape: 'sage' as const,
    pos: 'center 40%',
  },
  {
    src: '/images/dabbi-101.jpeg',
    title: 'Chin on Japji’s knee',
    note: 'Eyes half-closed in pure happiness outdoors with his favourite human.',
    rot: -1.9,
    tape: 'blush' as const,
    pos: 'center 58%',
  },
  {
    src: '/images/dabbi-124.jpeg',
    title: 'Warm family evenings',
    note: 'Sitting safely right between Japji & Papa — always part of everything.',
    rot: 1.4,
    tape: 'peach' as const,
    pos: 'center 46%',
  },
]

export function TogetherMoments() {
  const items = TOGETHER_CARDS.map((card) => {
    const found = DABBI_PHOTOS.find((p) => p.src === card.src)
    return {
      ...card,
      photo: found ?? {
        id: card.src,
        slotKey: card.src,
        src: card.src,
        alt: `Dabbi & Japji — ${card.title}`,
        caption: card.title,
        note: card.note,
        tag: 'moment' as const,
        objectPosition: card.pos,
        rotation: card.rot,
        tapeColor: card.tape,
      },
    }
  })

  return (
    <section
      id="together"
      className="polka-soft relative overflow-hidden bg-cream px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <DaisyDoodle
        className="pointer-events-none absolute top-10 left-8 hidden h-12 w-12 opacity-85 md:block"
        petalColor="#FFE4EC"
      />
      <TinyHeartDoodle
        className="pointer-events-none absolute top-16 right-10 hidden h-8 w-8 rotate-12 opacity-60 md:block"
        color="#F49BB2"
        filled
      />

      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-pink px-4 py-1 font-hand text-2xl leading-none font-bold text-cocoa">
            <TinyHeartDoodle className="h-4 w-4" color="#D8698A" filled />
            Our favourite love story
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
            Japji, Dabbi &amp; family
          </h2>
          <p className="mt-2.5 text-base font-bold text-cocoa-soft sm:text-lg">
            Because every photo of him with the people who loved him most feels like home.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, y: 18, rotate: item.rot * 1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: item.rot }}
              whileHover={{ rotate: 0, y: -5, scale: 1.02 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className="relative mx-auto w-full max-w-[320px]"
            >
              <WashiTape
                color={item.tape}
                className="absolute -top-3.5 left-1/2 z-20 h-6 w-22 -translate-x-1/2"
              />
              <div className="die-cut rounded-[1.8rem] bg-white p-3 pb-5">
                <DabbiPhoto
                  photo={{ ...item.photo, objectPosition: item.pos }}
                  roundedClass="rounded-[1.2rem]"
                  className="aspect-[3/4] w-full"
                />
                <figcaption className="mt-3 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-hand text-[1.55rem] leading-tight font-bold text-cocoa">
                      {item.title}
                    </p>
                    <PawPrint className="h-4 w-4 shrink-0 text-pink-deep/75" />
                  </div>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-cocoa-soft">
                    {item.note}
                  </p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFF0B5" />
      </div>
    </section>
  )
}
