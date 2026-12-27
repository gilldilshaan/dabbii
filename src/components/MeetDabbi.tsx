import { motion } from 'framer-motion'
import { DABBI_ID_TRAITS, MEET_PHOTO } from '../data/dabbi'
import { DabbiPhoto } from './DabbiPhoto'
import { DabbiMascot } from './DabbiMascot'
import {
  BoneDoodle,
  CurlyArrow,
  DaisyDoodle,
  PawPrint,
  ScallopEdge,
  TinyHeartDoodle,
  WashiTape,
} from './Doodles'

export function MeetDabbi() {
  const secondPhoto = MEET_PHOTO

  return (
    <section
      id="meet-dabbi"
      className="polka-white relative overflow-hidden bg-mint px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <BoneDoodle
        className="float-cute pointer-events-none absolute top-10 right-8 hidden w-16 rotate-12 opacity-80 md:block"
        fill="#FFFFFF"
        stroke="#59454A"
      />
      <DaisyDoodle
        className="pointer-events-none absolute bottom-14 left-6 hidden h-12 w-12 opacity-85 md:block"
        petalColor="#FFF7D6"
      />

      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
        {/* Left: Cute Polaroid portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 2.2 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative mx-auto w-full max-w-[330px] sm:max-w-[365px]"
        >
          <WashiTape
            color="blush"
            className="absolute -top-3.5 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-3"
          />

          <div className="kawaii-polaroid rounded-[1.5rem] p-3.5 pb-6 sm:p-4 sm:pb-7">
            <DabbiPhoto
              photo={secondPhoto}
              roundedClass="rounded-[1.1rem]"
              className="aspect-[3/4] w-full"
            />
            <p className="mt-3.5 text-center font-hand text-[1.7rem] leading-none font-bold text-cocoa">
              {secondPhoto.caption}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="absolute -top-12 -right-2 hidden -rotate-6 flex-col items-center sm:flex lg:-right-8"
          >
            <span className="die-cut-sm rounded-full bg-butter px-3 py-0.5 font-hand text-xl font-bold text-cocoa">
              those big black ears!
            </span>
            <CurlyArrow className="-mt-1 h-7 w-11 rotate-[125deg]" />
          </div>

          <div className="die-cut-sm absolute -bottom-4 -left-4 flex h-12 w-12 -rotate-12 items-center justify-center rounded-full bg-pink">
            <PawPrint className="h-6 w-6 text-white" />
          </div>
        </motion.div>

        {/* Right: Big friendly intro + colourful sticker diary card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#4F9A6E]">
            <PawPrint className="h-4 w-4" />
            Page 1 · Our favourite boy
          </span>

          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
            Meet Dabbi!
          </h2>

          <p className="mt-4 max-w-xl text-lg font-semibold leading-relaxed text-cocoa/88 sm:text-[1.2rem]">
            His favourite place wasn&apos;t just a room. It was wherever{' '}
            <span className="font-extrabold text-[#D8698A]">Japji</span> was —
            with big ears, a curious nose, strong food opinions and the softest
            little heart.
          </p>

          {/* Cute clickable illustrated Dabbi curled on his favourite rug */}
          <div className="mt-4 flex items-center gap-4">
            <DabbiMascot
              pose="rug"
              className="h-24 w-28 shrink-0"
              hoverNote="Click my rug!"
              clickNote="This rug is permanently mine. No reservations!"
              caption="his special rug"
            />
            <p className="font-hand text-2xl leading-snug font-bold text-cocoa/85">
              He had a special rug, special habits and one very special person.
            </p>
          </div>

          {/* Collectible Puppy ID diary sticker */}
          <div className="die-cut relative mt-6 rounded-[2rem] bg-cream p-5 sm:p-6">
            <WashiTape
              color="lavender"
              className="absolute -top-3.5 right-8 h-6 w-22 rotate-3"
            />
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-cocoa/12 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pink">
                  <TinyHeartDoodle className="h-4.5 w-4.5" color="#D8698A" filled />
                </span>
                <span className="font-display text-lg font-semibold text-cocoa">
                  Dabbi&apos;s Official Puppy Card
                </span>
              </div>
              <span className="rounded-full bg-butter px-3 py-0.5 font-hand text-lg font-bold text-cocoa">
                100% adorable
              </span>
            </div>

            <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {DABBI_ID_TRAITS.map((trait, idx) => {
                const chipBg = [
                  'bg-pink/55',
                  'bg-sky/60',
                  'bg-butter/65',
                  'bg-lavender/65',
                  'bg-mint/75',
                ][idx % 5]
                return (
                  <div
                    key={trait.label}
                    className={`rounded-2xl px-3.5 py-2.5 ${chipBg}`}
                  >
                    <dt className="text-[11px] font-extrabold uppercase tracking-wide text-cocoa/70">
                      {trait.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-cocoa">
                      {trait.value}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFF0B5" />
      </div>
    </section>
  )
}
