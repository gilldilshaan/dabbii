import { motion } from 'framer-motion'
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

const THROWBACK_SRCS = [
  {
    src: '/images/dabbi-127.jpeg',
    title: '3 years ago — little Dabbi!',
    note: 'Those giant black ears perched right on the window ledge, checking on everyone.',
    rot: -2.2,
    tape: 'peach' as const,
    pos: 'center 42%',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/images/dabbi-118.jpeg',
    title: 'Coolest boy in blue shades',
    note: 'Zero stress, maximum style — Dabbu knew he owned the room.',
    rot: 1.8,
    tape: 'lavender' as const,
    pos: 'center 35%',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/images/dabbi-109.jpeg',
    title: 'Hide-and-seek champion',
    note: 'Completely hidden behind the curtain (tail & pink croc totally didn’t give it away!).',
    rot: -1.6,
    tape: 'sage' as const,
    pos: 'center 48%',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/images/dabbi-104.jpeg',
    title: 'The ultimate boop-able snoot',
    note: 'Big curious nose and those softest amber-brown eyes right up close.',
    rot: 2.1,
    tape: 'blush' as const,
    pos: 'center 42%',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/images/dabbi-108.jpeg',
    title: 'Safe right next to Japji',
    note: '“He scared so he w me” — whenever anything startled him, he came straight to his safe place.',
    rot: -1.4,
    tape: 'lavender' as const,
    pos: 'center 32%',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/images/dabbi-111.jpeg',
    title: 'Courtyard milk & snack break',
    note: 'Spotted coat gleaming, happily focused on his little bowl outside.',
    rot: 1.6,
    tape: 'peach' as const,
    pos: 'center 35%',
    aspect: 'aspect-[3/4]',
  },
]

export function LittleDabbi() {
  const cards = THROWBACK_SRCS.map((item) => {
    const found = DABBI_PHOTOS.find((p) => p.src === item.src)
    return {
      ...item,
      photo: found ?? {
        id: item.src,
        slotKey: item.src,
        src: item.src,
        alt: `Dabbi — ${item.title}`,
        caption: item.title,
        note: item.note,
        tag: 'moment' as const,
        objectPosition: item.pos,
        rotation: item.rot,
        tapeColor: item.tape,
      },
    }
  })

  return (
    <section
      id="throwback"
      className="polka-white relative overflow-hidden bg-sky px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <BoneDoodle
        className="float-cute pointer-events-none absolute top-12 left-8 hidden w-14 -rotate-12 opacity-75 md:block"
        fill="#FFFFFF"
      />
      <DaisyDoodle className="pointer-events-none absolute top-14 right-8 hidden h-12 w-12 opacity-85 md:block" />
      <SparkleStar
        className="pointer-events-none absolute bottom-20 left-10 hidden h-6 w-6 md:block"
        color="#FFF0B5"
      />

      <div className="mx-auto max-w-5xl">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-6">
          <div>
            <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#4C8EC4]">
              <PawPrint className="h-4 w-4 text-pink-deep" />
              Little Dabbi &amp; silly throwback days
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
              Growing up adorable
            </h2>
            <p className="mt-2.5 text-base font-bold text-cocoa/80 sm:text-lg">
              From young throwback memories to blue sunglasses, curtain hide-and-seek &amp; boop-able snoots!
            </p>
          </div>

          <DabbiMascot
            pose="rollover"
            className="h-24 w-28 shrink-0"
            rollOnClick
            hoverNote="Tap to roll!"
            caption="baby energy"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => (
            <motion.figure
              key={card.src}
              initial={{ opacity: 0, y: 20, rotate: card.rot * 1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: card.rot }}
              whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className="relative mx-auto w-full max-w-[320px]"
            >
              <WashiTape
                color={card.tape}
                className="absolute -top-3.5 left-1/2 z-20 h-6 w-22 -translate-x-1/2"
              />
              <div className="kawaii-polaroid rounded-[1.6rem] p-3 pb-5">
                <DabbiPhoto
                  photo={{ ...card.photo, objectPosition: card.pos }}
                  roundedClass="rounded-[1.1rem]"
                  className={`${card.aspect} w-full`}
                />
                <figcaption className="mt-3 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-hand text-[1.55rem] leading-tight font-bold text-cocoa">
                      {card.title}
                    </p>
                    <TinyHeartDoodle
                      className="h-4 w-4 shrink-0"
                      color="#F48CA8"
                      filled
                    />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold leading-relaxed text-cocoa-soft">
                    {card.note}
                  </p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFDDE5" />
      </div>
    </section>
  )
}
