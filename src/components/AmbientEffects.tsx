import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PawPrint } from './Doodles'

interface Stamp {
  id: number
  x: number
  y: number
  rot: number
}

const PAW_STEPS = [
  { top: '8%', left: '14%', rot: 14 },
  { top: '16%', left: '62%', rot: -10 },
  { top: '25%', left: '18%', rot: 12 },
  { top: '34%', left: '60%', rot: -8 },
  { top: '43%', left: '16%', rot: 15 },
  { top: '52%', left: '58%', rot: -12 },
  { top: '61%', left: '20%', rot: 10 },
  { top: '70%', left: '62%', rot: -9 },
  { top: '79%', left: '18%', rot: 14 },
  { top: '88%', left: '58%', rot: -11 },
]

function ScrollPaw({
  index,
  total,
  progress,
  top,
  left,
  rot,
}: {
  index: number
  total: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  top: string
  left: string
  rot: number
}) {
  const start = index / total
  const end = Math.min(1, start + 0.08)
  const opacity = useTransform(progress, [Math.max(0, start - 0.02), end], [0, 0.28])
  const scale = useTransform(progress, [Math.max(0, start - 0.02), end], [0.55, 1])

  return (
    <motion.div
      style={{ top, left, opacity, scale, rotate: rot }}
      className="absolute"
    >
      <PawPrint className="h-4.5 w-4.5 text-[#D8698A]" />
    </motion.div>
  )
}

export function AmbientEffects() {
  const { scrollYProgress } = useScroll()
  const [stamps, setStamps] = useState<Stamp[]>([])
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Whisper-quiet tiny paw/heart impression on desktop clicks on open canvas
  useEffect(() => {
    if (reduced) return
    const isFine = window.matchMedia('(pointer: fine)').matches
    if (!isFine) return

    let counter = 0
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('button, a, input, [role="dialog"]')) return
      const id = ++counter
      const rot = (Math.random() - 0.5) * 32
      setStamps((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY, rot }])
      window.setTimeout(() => {
        setStamps((prev) => prev.filter((s) => s.id !== id))
      }, 950)
    }

    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [reduced])

  if (reduced) return null

  return (
    <>
      {/* Gentle vertical paw-print trail along the far-left scrapbook margin (wide screens) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-24 bottom-24 left-3 z-20 hidden w-9 xl:block"
      >
        {PAW_STEPS.map((step, i) => (
          <ScrollPaw
            key={i}
            index={i}
            total={PAW_STEPS.length}
            progress={scrollYProgress}
            top={step.top}
            left={step.left}
            rot={step.rot}
          />
        ))}
      </div>

      {/* Tiny fleeting paw stamp on open-paper click */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30">
        {stamps.map((stamp) => (
          <motion.span
            key={stamp.id}
            initial={{ opacity: 0.45, scale: 0.55, y: 0 }}
            animate={{ opacity: 0, scale: 1.05, y: -14 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: stamp.x - 10,
              top: stamp.y - 10,
              rotate: stamp.rot,
            }}
          >
            <PawPrint className="h-5 w-5 text-[#F48CA8]" />
          </motion.span>
        ))}
      </div>
    </>
  )
}
