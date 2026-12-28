import { motion } from 'framer-motion'
import { MemoryDoodleIcon, PawPrint, ScallopEdge } from './Doodles'

const SCHEDULE = [
  {
    time: 'Morning',
    title: 'Sunbeam neeni time',
    desc: 'Find the warmest patch of sunlight, stretch right out, belly up, legs floating straight in the air.',
    icon: 'sun' as const,
    bg: 'bg-[#FFF0B5]',
    dot: 'bg-[#E5BF52]',
  },
  {
    time: 'Lunch',
    title: 'The kitchen stare',
    desc: 'Walk quietly near the kitchen and stare right at Mumma until bread, chicken, paneer or snacks appear.',
    icon: 'bread' as const,
    bg: 'bg-[#FFE5CE]',
    dot: 'bg-[#E39A64]',
  },
  {
    time: 'Afternoon',
    title: 'Special rug patrol',
    desc: 'Claim his favourite rug, roll over for belly rubs, and politely reject every single plain roti.',
    icon: 'rug' as const,
    bg: 'bg-[#DDF3E5]',
    dot: 'bg-[#72BC90]',
  },
  {
    time: 'Bath day',
    title: 'Shower truce → mitti!',
    desc: 'Pretend to hate water, stand quietly once wet, then shake it all off and roll straight away in the mitti.',
    icon: 'water' as const,
    bg: 'bg-[#D9EEFF]',
    dot: 'bg-[#7DBAE8]',
  },
  {
    time: 'Evening',
    title: '“Dabbu, papa aa gaye!”',
    desc: 'Jump straight up, sprint to Papa, leap right onto him, run behind him & playfully tang his feet.',
    icon: 'papa' as const,
    bg: 'bg-[#FFDDE5]',
    dot: 'bg-[#F49BB2]',
  },
  {
    time: 'Midnight',
    title: 'Bedtime doorbell',
    desc: 'Stand softly whining in Japji’s room asking someone to open the door — one more adventure awaits!',
    icon: 'moon' as const,
    bg: 'bg-[#E8DFFF]',
    dot: 'bg-[#A78FE8]',
  },
]

export function DayInTheLife() {
  return (
    <section
      id="daily-life"
      className="polka-white relative overflow-hidden bg-pink px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#D8698A]">
            <PawPrint className="h-4 w-4" />
            Official royal routine
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
            A day in Dabbi&apos;s life
          </h2>
          <p className="mt-2.5 text-base font-bold text-cocoa/80 sm:text-lg">
            Because nobody had a more adorable schedule than our little boy.
          </p>
        </div>

        {/* Storybook pastel timeline */}
        <div className="relative mt-10">
          {/* Center vertical dashed line (desktop) */}
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 hidden w-0 border-l-[3px] border-dashed border-white sm:block md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-6">
            {SCHEDULE.map((item, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <motion.div
                  key={item.time}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`relative flex flex-col sm:pl-14 md:w-1/2 md:pl-0 ${
                    isLeft
                      ? 'md:pr-10 md:text-right'
                      : 'md:ml-auto md:pl-10 md:text-left'
                  }`}
                >
                  {/* Timeline paw dot */}
                  <span
                    aria-hidden="true"
                    className={`die-cut-sm absolute top-5 left-2 hidden h-7 w-7 items-center justify-center rounded-full sm:flex md:top-6 ${
                      isLeft
                        ? 'md:right-[-14px] md:left-auto'
                        : 'md:left-[-14px]'
                    } ${item.dot}`}
                  >
                    <PawPrint className="h-3.5 w-3.5 text-white" />
                  </span>

                  <div
                    className={`die-cut rounded-[1.8rem] p-5 transition duration-200 hover:-translate-y-1 ${item.bg}`}
                  >
                    <div
                      className={`flex items-center gap-3 ${
                        isLeft ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      <div className="hover-wag flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-white/90 shadow-xs">
                        <MemoryDoodleIcon icon={item.icon} className="h-8 w-8" />
                      </div>
                      <div>
                        <span className="inline-block rounded-full bg-white/85 px-3 py-0.5 font-hand text-lg leading-none font-bold text-cocoa">
                          {item.time}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-cocoa">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-2.5 text-sm font-bold leading-relaxed text-cocoa/85">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#FFFAF0" />
      </div>
    </section>
  )
}
