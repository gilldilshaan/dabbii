import { useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ImagePlus } from 'lucide-react'
import type { DabbiPhoto as DabbiPhotoItem } from '../data/dabbi'
import { usePhotos } from '../context/PhotoContext'
import { PawPrint, TinyHeartDoodle } from './Doodles'

interface HeartBurst {
  id: number
  x: number
  y: number
  drift: number
  color: string
}

interface DabbiPhotoProps {
  photo: DabbiPhotoItem
  className?: string
  imgClassName?: string
  eager?: boolean
  roundedClass?: string
  /** If true, clicking a missing photo opens the local photo tray */
  allowMountClick?: boolean
  /** Spawn floating pastel hearts when clicking the real photograph */
  heartBurstOnClick?: boolean
}

export function DabbiPhoto({
  photo,
  className = '',
  imgClassName = '',
  eager = false,
  roundedClass = 'rounded-2xl',
  allowMountClick = true,
  heartBurstOnClick = true,
}: DabbiPhotoProps) {
  const { resolveSrc, markSlotMissing, setTrayOpen } = usePhotos()
  const src = resolveSrc(photo)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const [hearts, setHearts] = useState<HeartBurst[]>([])

  const failed = failedSrc === src
  const loaded = loadedSrc === src

  const handleLoad = () => {
    setFailedSrc(null)
    setLoadedSrc(src)
    markSlotMissing(photo.slotKey, false)
  }

  const handleError = () => {
    setFailedSrc(src)
    setLoadedSrc(null)
    markSlotMissing(photo.slotKey, true)
  }

  const spawnHearts = (e: MouseEvent<HTMLDivElement>) => {
    if (!heartBurstOnClick) return
    const rect = e.currentTarget.getBoundingClientRect()
    const baseX = e.clientX - rect.left
    const baseY = e.clientY - rect.top
    const colors = ['#F48CA8', '#FFB8CA', '#A78FE8', '#FFD966']
    const now = Date.now()
    const created: HeartBurst[] = Array.from({ length: 6 }, (_, i) => ({
      id: now + i,
      x: baseX + (Math.random() - 0.5) * 34,
      y: baseY + (Math.random() - 0.5) * 18,
      drift: (Math.random() - 0.5) * 52,
      color: colors[i % colors.length],
    }))
    setHearts((prev) => [...prev.slice(-12), ...created])
    window.setTimeout(() => {
      const ids = new Set(created.map((h) => h.id))
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)))
    }, 1100)
  }

  const scale = photo.scale ?? 1
  const objectPosition = photo.objectPosition ?? 'center 35%'

  return (
    <div
      onClick={spawnHearts}
      className={`relative overflow-hidden bg-pink/40 ${roundedClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={photo.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          style={{
            objectPosition,
            transform: scale !== 1 ? `scale(${scale})` : undefined,
          }}
        />
      ) : null}

      {!failed && !loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-pink/50"
        />
      )}

      {/* Bright, adorable sticker-mount when Dabbi's real photo hasn't been dropped in yet */}
      {failed && (
        <div className="polka-white absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE6ED] via-[#FFF4CC] to-[#E0F2FF] p-5 text-center">
          <div className="die-cut-sm mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white">
            <PawPrint className="h-7 w-7 text-pink-deep" />
          </div>

          <p className="font-display text-lg leading-tight font-semibold text-cocoa sm:text-xl">
            Dabbi&apos;s photo goes here!
          </p>
          <p className="mt-1.5 max-w-[22ch] font-sans text-xs font-semibold leading-relaxed text-cocoa-soft">
            Add{' '}
            <code className="rounded-md bg-white/90 px-1.5 py-0.5 font-sans text-[11px] font-bold text-cocoa shadow-2xs">
              {photo.slotKey}.jpg
            </code>{' '}
            to <span className="font-extrabold text-cocoa">public/images/</span>
          </p>

          {allowMountClick && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setTrayOpen(true)
              }}
              className="kawaii-btn mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-pink-deep px-4 py-2 text-xs font-bold text-white"
            >
              <ImagePlus className="h-3.5 w-3.5" />
              Add photo now!
            </button>
          )}
        </div>
      )}

      {/* Floating hearts burst on photo click */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.span
              key={h.id}
              initial={{ x: h.x - 10, y: h.y - 10, scale: 0.35, opacity: 1 }}
              animate={{
                x: h.x - 10 + h.drift,
                y: h.y - 92,
                scale: [0.4, 1.25, 0.9],
                opacity: [1, 1, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.0, ease: 'easeOut' }}
              className="absolute"
            >
              <TinyHeartDoodle className="h-6 w-6" color={h.color} filled />
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
