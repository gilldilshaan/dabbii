import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, RotateCcw, Sparkles } from 'lucide-react'
import { DABBI_QUIZ } from '../data/dabbi'
import { BoneDoodle, PawPrint, ScallopEdge, TinyHeartDoodle, WashiTape } from './Doodles'

const CONFETTI_DOTS = [
  { x: -130, y: -72, color: '#FFDDE5', rot: 22 },
  { x: -90, y: -118, color: '#DDF3E5', rot: -18 },
  { x: -46, y: -92, color: '#FFF0B5', rot: 45 },
  { x: 0, y: -130, color: '#D9EEFF', rot: 12 },
  { x: 52, y: -96, color: '#FFDDE5', rot: -32 },
  { x: 94, y: -116, color: '#DDF3E5', rot: 35 },
  { x: 132, y: -70, color: '#FFF0B5', rot: -20 },
  { x: -102, y: -34, color: '#D9EEFF', rot: 18 },
  { x: 108, y: -30, color: '#F49BB2', rot: -25 },
]

const OPTION_PASTELS = [
  'bg-pink/55 hover:bg-pink',
  'bg-butter/65 hover:bg-butter',
  'bg-sky/65 hover:bg-sky',
  'bg-mint/70 hover:bg-mint',
]

export function PersonalityQuiz() {
  const [step, setStep] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = DABBI_QUIZ[step]
  const isAnswered = selectedId !== null
  const isCorrect = selectedId === current?.correctId

  const handleChoose = (optionId: string) => {
    if (isAnswered) return
    setSelectedId(optionId)
    if (optionId === current.correctId) {
      setScore((s) => s + 1)
    }
  }

  const handleNext = () => {
    if (step + 1 >= DABBI_QUIZ.length) {
      setFinished(true)
    } else {
      setStep((s) => s + 1)
      setSelectedId(null)
    }
  }

  const handleRestart = () => {
    setStep(0)
    setSelectedId(null)
    setScore(0)
    setFinished(false)
  }

  const resultCopy =
    score === DABBI_QUIZ.length
      ? {
          badge: `${score}/${DABBI_QUIZ.length} · Certified Favourite Human!`,
          title: 'You know Dabbi by heart!',
          text: 'Chicken, bread, sweets & sunny neenis approved. Roti rejected, Mumma stared at, Papa greeted, rug respected, door opened. Dabbi is wagging with pure pride!',
        }
      : score >= Math.ceil(DABBI_QUIZ.length * 0.6)
        ? {
            badge: `${score}/${DABBI_QUIZ.length} · Official Rug Neighbour`,
            title: 'So close to perfection!',
            text: 'You clearly shared so many warm moments with our little explorer — just keep a slice of bread or extra chicken handy next time!',
          }
        : {
            badge: `${score}/${DABBI_QUIZ.length} · Curious Puppy Pal`,
            title: 'A super cute warm-up!',
            text: 'Dabbi forgives everyone who remembers the golden rule: always yes to yummy human food and sweets, never yes to roti.',
          }

  return (
    <section
      id="quiz"
      className="polka-white relative overflow-hidden bg-lavender px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <BoneDoodle className="pointer-events-none absolute top-12 right-8 hidden w-16 rotate-12 opacity-75 md:block" />

      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#7C60CE]">
            <PawPrint className="h-4 w-4 text-pink-deep" />
            Puppy personality quiz
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
            How well do you REALLY know Dabbi?
          </h2>
        </div>

        <div className="die-cut relative mt-8 rounded-[2.4rem] bg-cream p-6 sm:p-8">
          <WashiTape
            color="peach"
            className="absolute -top-3.5 left-1/2 h-6 w-26 -translate-x-1/2 -rotate-2"
          />

          {/* Cute paw progress strip */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Quiz progress">
              {DABBI_QUIZ.map((q, idx) => {
                const active = !finished && idx === step
                const done = finished || idx < step
                return (
                  <span
                    key={q.id}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-2xs transition ${
                      done
                        ? 'bg-mint-deep text-white'
                        : active
                          ? 'scale-115 bg-pink-deep text-white'
                          : 'bg-white text-cocoa/25'
                    }`}
                  >
                    <PawPrint className="h-3.5 w-3.5" />
                  </span>
                )
              })}
            </div>
            <span className="rounded-full bg-butter px-3 py-1 text-xs font-extrabold text-cocoa">
              {finished ? 'All done!' : `Q${step + 1} / ${DABBI_QUIZ.length}`}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.28 }}
              >
                <h3 className="font-display text-2xl font-bold leading-snug text-cocoa sm:text-[1.7rem]">
                  {current.question}
                </h3>

                <div className="mt-5 space-y-3">
                  {current.options.map((opt, idx) => {
                    const picked = selectedId === opt.id
                    const isRightOpt = opt.id === current.correctId
                    let style = OPTION_PASTELS[idx % OPTION_PASTELS.length]

                    if (isAnswered) {
                      if (isRightOpt) {
                        style = 'bg-mint ring-3 ring-mint-deep text-cocoa'
                      } else if (picked) {
                        style = 'bg-pink ring-3 ring-pink-deep text-cocoa'
                      } else {
                        style = 'bg-white/70 opacity-55'
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleChoose(opt.id)}
                        className={`kawaii-btn flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-left text-base font-bold text-cocoa disabled:cursor-default disabled:hover:transform-none ${style}`}
                      >
                        <span>{opt.text}</span>
                        {isAnswered && isRightOpt && (
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint-deep text-white">
                            <Check className="h-4 w-4" />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border-3 border-white p-4 shadow-sm sm:flex-row sm:items-center ${
                        isCorrect ? 'bg-mint' : 'bg-butter'
                      }`}
                    >
                      <p className="text-sm font-bold leading-relaxed text-cocoa">
                        {isCorrect ? current.correctFeedback : current.wrongFeedback}
                      </p>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="kawaii-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#F48CA8] px-5 py-2.5 text-sm font-bold text-white"
                      >
                        {step + 1 === DABBI_QUIZ.length ? 'See score!' : 'Next'}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative py-4 text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 left-1/2"
                >
                  {CONFETTI_DOTS.map((dot, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{
                        x: dot.x,
                        y: dot.y,
                        scale: [0, 1.25, 0.9],
                        opacity: [1, 1, 0],
                        rotate: dot.rot,
                      }}
                      transition={{ duration: 1.25, ease: 'easeOut' }}
                      style={{
                        position: 'absolute',
                        width: 12,
                        height: 12,
                        borderRadius: idx % 2 === 0 ? '999px' : '4px',
                        backgroundColor: dot.color,
                      }}
                    />
                  ))}
                </div>

                <div className="die-cut-sm mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pink">
                  {score === DABBI_QUIZ.length ? (
                    <TinyHeartDoodle className="h-8 w-8" color="#D8698A" filled />
                  ) : (
                    <Sparkles className="h-7 w-7 text-[#7C60CE]" />
                  )}
                </div>

                <p className="mt-4 inline-block rounded-full bg-butter px-4 py-1 text-xs font-extrabold text-cocoa shadow-2xs">
                  {resultCopy.badge}
                </p>

                <h3 className="mt-3 font-display text-3xl font-bold text-cocoa">
                  {resultCopy.title}
                </h3>

                <p className="mx-auto mt-2.5 max-w-md text-base font-semibold leading-relaxed text-cocoa-soft">
                  {resultCopy.text}
                </p>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="kawaii-btn mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#A78FE8] px-6 py-3 text-sm font-bold text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                  Play again!
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#615CA8" />
      </div>
    </section>
  )
}
