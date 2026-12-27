import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PawPrint, TinyHeartDoodle } from './Doodles'

export type DabbiPose = 'chicken' | 'rug' | 'rollover' | 'door' | 'moon' | 'hearts'

interface DabbiMascotProps {
  pose: DabbiPose
  className?: string
  /** Optional tooltip shown on hover (e.g. "Dabbi approved 🍗") */
  hoverNote?: string
  /** Optional cute message bubble shown when clicked */
  clickNote?: string
  /** When true, clicking triggers a joyful roll-over spin */
  rollOnClick?: boolean
  /** Small caption badge underneath */
  caption?: string
}

/**
 * Consistent kawaii storybook mascot inspired by Dabbi's real look:
 * white coat with black spots, large black floppy ears, prominent black eye patch,
 * warm brown eyes with catchlights, cute round nose & rosy cheeks.
 * (Clearly a decorative illustration — never replaces his real photographs.)
 */
function DabbiFace({
  eyesClosed = false,
  x = 60,
  y = 50,
  scale = 1,
}: {
  eyesClosed?: boolean
  x?: number
  y?: number
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Dabbi's iconic big upright black ears (matching his real photos!) */}
      <path
        d="M-24 -6 L-30 -32 Q-20 -34 -8 -16 Z"
        fill="#352B2E"
        stroke="#59454A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M24 -6 L30 -32 Q20 -34 8 -16 Z"
        fill="#352B2E"
        stroke="#59454A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Soft round white head */}
      <ellipse
        cx="0"
        cy="0"
        rx="25"
        ry="22"
        fill="#FFFFFF"
        stroke="#59454A"
        strokeWidth="2.5"
      />

      {/* Distinctive black patch around one eye */}
      <ellipse
        cx="-10"
        cy="-3"
        rx="10.5"
        ry="9.5"
        transform="rotate(-12 -10 -3)"
        fill="#352B2E"
      />

      {/* Warm brown eyes with sweet sparkle catchlights (or sleepy arcs) */}
      {eyesClosed ? (
        <>
          <path
            d="M-14 -1 q4 4 8 0"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M6 -1 q4 4 8 0"
            fill="none"
            stroke="#59454A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="-10" cy="-2" r="4.6" fill="#6E4634" />
          <circle cx="-11.5" cy="-3.6" r="1.6" fill="#FFFFFF" />
          <circle cx="-8.2" cy="-0.6" r="0.8" fill="#FFFFFF" />

          <circle cx="10" cy="-2" r="4.6" fill="#6E4634" />
          <circle cx="8.5" cy="-3.6" r="1.6" fill="#FFFFFF" />
          <circle cx="11.8" cy="-0.6" r="0.8" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy pastel blush cheeks */}
      <ellipse cx="-16" cy="6" rx="4.2" ry="2.6" fill="#FFB8CA" opacity="0.72" />
      <ellipse cx="16" cy="6" rx="4.2" ry="2.6" fill="#FFB8CA" opacity="0.72" />

      {/* Cute little round nose */}
      <ellipse cx="0" cy="4.5" rx="4.6" ry="3.4" fill="#352B2E" />
      <ellipse cx="-1.3" cy="3.5" rx="1.4" ry="0.9" fill="#FFFFFF" opacity="0.6" />

      {/* Sweet happy smile */}
      <path
        d="M-5.5 10 Q0 14.5 5.5 10"
        fill="none"
        stroke="#59454A"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  )
}

function MascotSvg({ pose }: { pose: DabbiPose }) {
  switch (pose) {
    case 'chicken':
      return (
        <svg viewBox="0 0 130 124" className="h-full w-full" aria-hidden="true">
          {/* Tiny floating sparkle */}
          <path
            d="M104 20l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z"
            fill="#FFD966"
          />
          {/* Tail */}
          <path
            d="M32 82c-8-4-11-12-7-17"
            fill="none"
            stroke="#59454A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* White spotted body */}
          <ellipse cx="58" cy="86" rx="23" ry="18" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.5" />
          <ellipse cx="47" cy="83" rx="7" ry="5.5" fill="#352B2E" />
          {/* Little paws */}
          <ellipse cx="45" cy="103" rx="7" ry="5" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.3" />
          <ellipse cx="69" cy="103" rx="7" ry="5" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.3" />
          {/* Holding a yummy chicken drumstick! */}
          <g transform="translate(86 78) rotate(-26)">
            <rect x="-4" y="6" width="8" height="17" rx="3.5" fill="#FFFDF8" stroke="#59454A" strokeWidth="2.2" />
            <circle cx="-3.5" cy="23" r="3.4" fill="#FFFDF8" stroke="#59454A" strokeWidth="2" />
            <circle cx="3.5" cy="23" r="3.4" fill="#FFFDF8" stroke="#59454A" strokeWidth="2" />
            <ellipse cx="0" cy="-2" rx="12" ry="14" fill="#E99A63" stroke="#59454A" strokeWidth="2.3" />
            <path d="M-4 -9c4-1 7 2 7 6" fill="none" stroke="#FFE3C2" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Dabbi's cute face */}
          <DabbiFace x={58} y={50} scale={0.96} />
        </svg>
      )

    case 'rug':
      return (
        <svg viewBox="0 0 144 118" className="h-full w-full" aria-hidden="true">
          {/* Special cozy pastel rug with little fringes */}
          <rect x="12" y="72" width="120" height="34" rx="14" fill="#FFDDE5" stroke="#59454A" strokeWidth="2.4" />
          <rect x="20" y="78" width="104" height="22" rx="10" fill="#FFF0F4" stroke="#F49BB2" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M7 79h5M7 89h5M7 99h5M132 79h5M132 89h5M132 99h5" stroke="#59454A" strokeWidth="2.4" strokeLinecap="round" />
          {/* Curled white spotted body */}
          <ellipse cx="72" cy="76" rx="28" ry="15" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.4" />
          <ellipse cx="86" cy="74" rx="8" ry="6" fill="#352B2E" />
          <ellipse cx="52" cy="87" rx="7.5" ry="4.5" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.2" />
          <ellipse cx="84" cy="87" rx="7.5" ry="4.5" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.2" />
          {/* Cozy happy face */}
          <DabbiFace x={66} y={48} scale={0.92} />
        </svg>
      )

    case 'rollover':
      return (
        <svg viewBox="0 0 140 120" className="h-full w-full" aria-hidden="true">
          {/* Cute motion swirl */}
          <path
            d="M18 52c0-20 16-34 36-34"
            fill="none"
            stroke="#A78FE8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          <path d="M122 66c0 19-16 34-36 34" fill="none" stroke="#F49BB2" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
          {/* Belly-up body with legs happily in the air! */}
          <ellipse cx="72" cy="68" rx="28" ry="20" transform="rotate(-18 72 68)" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.5" />
          <ellipse cx="85" cy="73" rx="8" ry="6" fill="#352B2E" />
          {/* Little paws kicking in the air */}
          <ellipse cx="52" cy="46" rx="5.5" ry="9" transform="rotate(-22 52 46)" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.2" />
          <ellipse cx="66" cy="42" rx="5.5" ry="9" transform="rotate(6 66 42)" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.2" />
          <ellipse cx="86" cy="49" rx="5.5" ry="8.5" transform="rotate(28 86 49)" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.2" />
          {/* Tilted delighted face */}
          <g transform="rotate(14 48 72)">
            <DabbiFace x={48} y={70} scale={0.82} />
          </g>
        </svg>
      )

    case 'door':
      return (
        <svg viewBox="0 0 138 124" className="h-full w-full" aria-hidden="true">
          {/* Little wooden storybook door */}
          <rect x="66" y="16" width="52" height="90" rx="10" fill="#FFE2EC" stroke="#59454A" strokeWidth="2.5" />
          <rect x="74" y="26" width="36" height="32" rx="6" fill="#FFF7FA" stroke="#F49BB2" strokeWidth="2" />
          <rect x="74" y="66" width="36" height="30" rx="6" fill="#FFF7FA" stroke="#F49BB2" strokeWidth="2" />
          <circle cx="76" cy="61" r="4" fill="#FFD966" stroke="#59454A" strokeWidth="1.8" />
          {/* Curious Dabbi standing beside the door */}
          <ellipse cx="42" cy="84" rx="19" ry="16" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.4" />
          <ellipse cx="32" cy="81" rx="6.5" ry="5" fill="#352B2E" />
          <ellipse cx="33" cy="100" rx="6" ry="4.5" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.1" />
          <ellipse cx="52" cy="100" rx="6" ry="4.5" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.1" />
          <DabbiFace x={42} y={54} scale={0.84} />
        </svg>
      )

    case 'moon':
      return (
        <svg viewBox="0 0 144 122" className="h-full w-full" aria-hidden="true">
          {/* Soft glowing crescent moon */}
          <path
            d="M108 42A17 17 0 0190 16a18 18 0 1018 26z"
            fill="#FFF0B5"
            stroke="#E5BF52"
            strokeWidth="1.8"
          />
          <circle cx="30" cy="24" r="3" fill="#FFF0B5" />
          <circle cx="48" cy="16" r="2" fill="#FFDDE5" />
          {/* Cozy cloud cushion */}
          <path
            d="M28 96h80c12 0 19-7 19-16 0-8-6-15-15-16-2-8-10-14-19-14-8 0-15 4-19 10-4-2-9-3-14-3-10 0-18 8-18 17 0 1 0 1 0 2-6 2-14 7-14 14 0 4 5 6 0 6z"
            fill="#FFFFFF"
            fillOpacity="0.92"
            stroke="#59454A"
            strokeWidth="2.2"
            strokeOpacity="0.35"
          />
          {/* Sleepy curled Dabbi (eyes closed, little paws tucked) */}
          <ellipse cx="68" cy="79" rx="25" ry="14" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.4" />
          <ellipse cx="82" cy="77" rx="7.5" ry="5.5" fill="#352B2E" />
          <DabbiFace x={60} y={54} scale={0.86} eyesClosed />
          {/* Sweet little Zzz */}
          <text x="92" y="48" fill="#FFF0B5" fontFamily="Fredoka, sans-serif" fontSize="14" fontWeight="700">
            z
          </text>
          <text x="102" y="38" fill="#FFDDE5" fontFamily="Fredoka, sans-serif" fontSize="11" fontWeight="700">
            z
          </text>
        </svg>
      )

    case 'hearts':
      return (
        <svg viewBox="0 0 134 122" className="h-full w-full" aria-hidden="true">
          {/* Floating pastel hearts */}
          <path
            d="M28 32c0-4-5-6.5-8-2.5-3-4-8-1.5-8 2.5 0 4.5 8 9 8 9s8-4.5 8-9z"
            fill="#F49BB2"
          />
          <path
            d="M120 38c0-3.5-4.5-6-7-2.2-2.5-3.8-7-1.3-7 2.2 0 4 7 8 7 8s7-4 7-8z"
            fill="#FFDDE5"
            stroke="#F49BB2"
            strokeWidth="1.2"
          />
          <path
            d="M110 20c0-2.5-3-4-5-1.5-2-2.5-5-1-5 1.5 0 2.8 5 5.5 5 5.5s5-2.7 5-5.5z"
            fill="#A78FE8"
          />
          {/* Body */}
          <ellipse cx="67" cy="86" rx="22" ry="17" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.4" />
          <ellipse cx="78" cy="84" rx="7" ry="5.5" fill="#352B2E" />
          <ellipse cx="55" cy="102" rx="6.5" ry="4.5" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.2" />
          <ellipse cx="79" cy="102" rx="6.5" ry="4.5" fill="#FFFFFF" stroke="#59454A" strokeWidth="2.2" />
          <DabbiFace x={67} y={52} scale={0.94} />
        </svg>
      )
  }
}

export function DabbiMascot({
  pose,
  className = 'w-28 h-28',
  hoverNote,
  clickNote,
  rollOnClick = false,
  caption,
}: DabbiMascotProps) {
  const [hovered, setHovered] = useState(false)
  const [bubbleOpen, setBubbleOpen] = useState(false)
  const [rollCount, setRollCount] = useState(0)

  const interactive = Boolean(clickNote || rollOnClick)

  const handleClick = () => {
    if (rollOnClick) setRollCount((c) => c + 1)
    if (clickNote) {
      setBubbleOpen((open) => !open)
    }
  }

  return (
    <div
      className={`relative inline-flex flex-col items-center ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Hover tooltip (e.g. "Dabbi approved 🍗") */}
      <AnimatePresence>
        {hoverNote && hovered && !bubbleOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            className="die-cut-sm pointer-events-none absolute -top-10 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-butter px-3.5 py-1 font-display text-xs font-bold text-cocoa"
          >
            {hoverNote}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click memory bubble */}
      <AnimatePresence>
        {clickNote && bubbleOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.9 }}
            className="die-cut-sm absolute -top-16 left-1/2 z-30 w-52 -translate-x-1/2 rounded-2xl bg-white px-3.5 py-2 text-center font-hand text-xl leading-tight font-bold text-cocoa"
          >
            {clickNote}
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {interactive ? (
        <motion.button
          type="button"
          onClick={handleClick}
          animate={{ rotate: rollCount * 360 }}
          transition={{ type: 'spring', stiffness: 130, damping: 14 }}
          whileHover={{ scale: 1.09, y: -4 }}
          whileTap={{ scale: 0.95 }}
          aria-label={clickNote ? `Illustrated Dabbi (${pose}): tap for a note` : 'Tap Dabbi to make him roll over'}
          className="h-full w-full cursor-pointer rounded-3xl focus-visible:outline-offset-2"
        >
          <MascotSvg pose={pose} />
        </motion.button>
      ) : (
        <div className="h-full w-full">
          <MascotSvg pose={pose} />
        </div>
      )}

      {caption && (
        <span className="-mt-1 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 font-hand text-base leading-none font-bold text-cocoa shadow-2xs">
          {pose === 'hearts' ? (
            <TinyHeartDoodle className="h-3 w-3" color="#F48CA8" filled />
          ) : (
            <PawPrint className="h-3 w-3 text-pink-deep" />
          )}
          {caption}
        </span>
      )}
    </div>
  )
}
