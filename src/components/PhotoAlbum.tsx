import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Film,
  ImagePlus,
  Maximize2,
  Play,
  Sparkles,
  X,
} from 'lucide-react'
import {
  DABBI_PHOTOS,
  DABBI_VIDEOS,
  type DabbiPhoto as DabbiPhotoItem,
  type DabbiVideo,
} from '../data/dabbi'
import { usePhotos } from '../context/PhotoContext'
import { DabbiPhoto } from './DabbiPhoto'
import {
  ClothespinDoodle,
  DaisyDoodle,
  PawPrint,
  ScallopEdge,
  TinyHeartDoodle,
  WashiTape,
} from './Doodles'

type AlbumTab = 'favourites' | 'all-photos' | 'videos'

type LightboxItem =
  | { kind: 'photo'; data: DabbiPhotoItem }
  | { kind: 'video'; data: DabbiVideo }

export function PhotoAlbum() {
  const { extraPhotos, setTrayOpen } = usePhotos()
  const allPhotos: DabbiPhotoItem[] = useMemo(
    () => [...DABBI_PHOTOS, ...extraPhotos],
    [extraPhotos],
  )
  const favouritePhotos = useMemo(
    () => allPhotos.filter((p) => p.featured),
    [allPhotos],
  )

  const [tab, setTab] = useState<AlbumTab>('favourites')
  const [visiblePhotosCount, setVisiblePhotosCount] = useState(12)
  const [visibleVideosCount, setVisibleVideosCount] = useState(9)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const activeItems: LightboxItem[] = useMemo(() => {
    if (tab === 'videos') {
      return DABBI_VIDEOS.map((data) => ({ kind: 'video', data }))
    }
    const list = tab === 'favourites' ? favouritePhotos : allPhotos
    return list.map((data) => ({ kind: 'photo', data }))
  }, [tab, favouritePhotos, allPhotos])

  const shownItems = useMemo(() => {
    if (tab === 'favourites') return activeItems
    if (tab === 'videos') return activeItems.slice(0, visibleVideosCount)
    return activeItems.slice(0, visiblePhotosCount)
  }, [tab, activeItems, visiblePhotosCount, visibleVideosCount])

  const remaining = Math.max(0, activeItems.length - shownItems.length)
  const selectedItem = selectedIndex !== null ? activeItems[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % activeItems.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + activeItems.length) % activeItems.length,
        )
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, activeItems.length])

  const switchTab = (next: AlbumTab) => {
    setTab(next)
    setSelectedIndex(null)
  }

  return (
    <section
      id="album"
      className="polka-white relative overflow-hidden bg-pink px-6 pt-14 pb-22 sm:px-10 sm:pt-18 sm:pb-24"
    >
      <DaisyDoodle className="pointer-events-none absolute top-10 right-6 hidden h-14 w-14 opacity-90 md:block" />
      <TinyHeartDoodle
        className="pointer-events-none absolute bottom-16 left-8 hidden h-8 w-8 -rotate-12 opacity-60 md:block"
        color="#FFFFFF"
        filled
      />

      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
          <div>
            <span className="die-cut-sm inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 font-hand text-2xl leading-none font-bold text-[#D8698A]">
              <PawPrint className="h-4 w-4" />
              {allPhotos.length} real photos &amp; {DABBI_VIDEOS.length} videos!
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-cocoa sm:text-5xl">
              Dabbi&apos;s photo &amp; video album
            </h2>
            <p className="mt-2 max-w-xl text-base font-bold text-cocoa/80">
              Somehow, the smallest paws leave the biggest footprints. Tap any
              memory to open it full screen!
            </p>
          </div>

          <button
            type="button"
            onClick={() => setTrayOpen(true)}
            className="kawaii-btn inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-cocoa"
          >
            <ImagePlus className="h-4 w-4 text-pink-deep" />
            Add more photos
          </button>
        </div>

        {/* Cute pastel filter tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
          <button
            type="button"
            onClick={() => switchTab('favourites')}
            className={`kawaii-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-sm font-extrabold ${
              tab === 'favourites'
                ? 'bg-[#F48CA8] text-white'
                : 'bg-white text-cocoa hover:bg-butter'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Favourites ({favouritePhotos.length})
          </button>
          <button
            type="button"
            onClick={() => switchTab('all-photos')}
            className={`kawaii-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-sm font-extrabold ${
              tab === 'all-photos'
                ? 'bg-[#F48CA8] text-white'
                : 'bg-white text-cocoa hover:bg-sky'
            }`}
          >
            <PawPrint className="h-4 w-4" />
            All photos ({allPhotos.length})
          </button>
          <button
            type="button"
            onClick={() => switchTab('videos')}
            className={`kawaii-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-sm font-extrabold ${
              tab === 'videos'
                ? 'bg-[#A78FE8] text-white'
                : 'bg-white text-cocoa hover:bg-lavender'
            }`}
          >
            <Film className="h-4 w-4" />
            Videos ({DABBI_VIDEOS.length})
          </button>
        </div>

        {/* Cute hanging twine clothesline */}
        <div
          aria-hidden="true"
          className="relative mt-8 hidden h-7 items-center justify-around sm:flex"
        >
          <span className="absolute inset-x-0 top-3 h-0 border-t-[3px] border-dashed border-cocoa/30" />
          <ClothespinDoodle className="relative z-10 h-8 w-4.5 -rotate-6" />
          <PawPrint className="relative z-10 h-5 w-5 text-white drop-shadow-2xs" />
          <ClothespinDoodle className="relative z-10 h-8 w-4.5 rotate-6" />
          <TinyHeartDoodle className="relative z-10 h-5 w-5" color="#FFFFFF" filled />
          <ClothespinDoodle className="relative z-10 h-8 w-4.5 -rotate-3" />
        </div>

        {/* Varied-size Polaroid photo & video grid */}
        <div className="mt-8 grid grid-cols-1 items-start gap-7 sm:mt-5 sm:grid-cols-2 lg:grid-cols-3">
          {shownItems.map((item, index) => {
            if (item.kind === 'video') {
              const vid = item.data
              return (
                <motion.figure
                  key={vid.id}
                  initial={{ opacity: 0, y: 16, rotate: vid.rotation }}
                  whileInView={{ opacity: 1, y: 0, rotate: vid.rotation }}
                  whileHover={{ rotate: 0, y: -5, scale: 1.02 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.38 }}
                  className="group relative mx-auto w-full max-w-[330px]"
                >
                  <WashiTape
                    color={vid.tapeColor}
                    className="absolute -top-3.5 left-1/2 z-20 h-6 w-22 -translate-x-1/2 -rotate-2"
                  />
                  <div className="kawaii-polaroid rounded-[1.5rem] p-3 pb-5">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-label={`Play video: ${vid.caption}`}
                      className="relative block aspect-[4/4.2] w-full cursor-pointer overflow-hidden rounded-[1rem] bg-cocoa/10"
                    >
                      <video
                        src={`${vid.src}#t=0.5`}
                        preload="metadata"
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-cocoa/18 transition group-hover:bg-cocoa/28">
                        <span className="die-cut-sm flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#D8698A] transition duration-300 group-hover:scale-112">
                          <Play className="ml-0.5 h-6 w-6 fill-current" />
                        </span>
                      </span>
                    </button>
                    <figcaption className="mt-3 px-1">
                      <p className="font-hand text-[1.6rem] leading-tight font-bold text-cocoa">
                        {vid.caption}
                      </p>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="rounded-full bg-lavender px-2.5 py-0.5 text-[11px] font-extrabold text-cocoa">
                          Video memory
                        </span>
                        <Film className="h-4 w-4 text-[#7C60CE]" />
                      </div>
                    </figcaption>
                  </div>
                </motion.figure>
              )
            }

            const photo = item.data
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 16, rotate: photo.rotation }}
                whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
                whileHover={{ rotate: 0, y: -5, scale: 1.03 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.38 }}
                className={`group relative mx-auto w-full ${
                  tab === 'favourites' && index === 0
                    ? 'max-w-[355px]'
                    : 'max-w-[320px]'
                }`}
              >
                {index % 2 === 0 && (
                  <span
                    aria-hidden="true"
                    className="die-cut-sm pointer-events-none absolute -right-2.5 -bottom-2 z-20 flex h-8 w-8 rotate-12 items-center justify-center rounded-full bg-butter"
                  >
                    <TinyHeartDoodle className="h-4 w-4" color="#E86D8E" filled />
                  </span>
                )}

                <WashiTape
                  color={photo.tapeColor}
                  className="absolute -top-3.5 left-1/2 z-20 h-6 w-22 -translate-x-1/2"
                  style={{
                    transform: `translateX(-50%) rotate(${index % 2 === 0 ? -4 : 4}deg)`,
                  }}
                />

                <div className="kawaii-polaroid rounded-[1.5rem] p-3 pb-5">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedIndex(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedIndex(index)
                      }
                    }}
                    aria-label={`Open photo: ${photo.caption}`}
                    className="relative cursor-zoom-in overflow-hidden rounded-[1rem] focus-visible:outline-offset-2"
                  >
                    <DabbiPhoto
                      photo={photo}
                      roundedClass="rounded-[1rem]"
                      className={`${photo.aspect ?? 'aspect-[4/4.2]'} w-full`}
                    />

                    <span
                      aria-hidden="true"
                      className="die-cut-sm pointer-events-none absolute right-2.5 bottom-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-cocoa opacity-0 transition duration-300 group-hover:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>

                  <figcaption className="mt-3 px-1">
                    <p className="font-hand text-[1.55rem] leading-tight font-bold text-cocoa">
                      {photo.caption}
                    </p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-extrabold text-cocoa-soft">
                        {photo.dateHint ?? 'Cherished photo'}
                      </span>
                      <PawPrint className="h-4 w-4 text-pink-deep/70" />
                    </div>
                  </figcaption>
                </div>
              </motion.figure>
            )
          })}
        </div>

        {/* Load more / Show all controls so all 98 photos & 36 videos stay super fast */}
        {remaining > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (tab === 'videos') {
                  setVisibleVideosCount((c) => c + 12)
                } else {
                  setVisiblePhotosCount((c) => c + 24)
                }
              }}
              className="kawaii-btn cursor-pointer rounded-full bg-white px-7 py-3 font-display text-base font-bold text-cocoa hover:bg-butter"
            >
              Show more {tab === 'videos' ? 'videos' : 'photos'} ({remaining} left!)
            </button>
            <button
              type="button"
              onClick={() => {
                if (tab === 'videos') {
                  setVisibleVideosCount(DABBI_VIDEOS.length)
                } else {
                  setVisiblePhotosCount(allPhotos.length)
                }
              }}
              className="kawaii-btn cursor-pointer rounded-full bg-butter px-6 py-3 font-display text-base font-bold text-cocoa"
            >
              Show all {activeItems.length}
            </button>
          </div>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <ScallopEdge color="#E8DFFF" />
      </div>

      {/* Full-screen Photo & Video Lightbox */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/60 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedItem.data.caption}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="die-cut relative w-full max-w-3xl rounded-[2rem] bg-cream p-4 pb-6 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close viewer"
                className="kawaii-btn absolute -top-3.5 -right-3.5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-pink text-cocoa"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative">
                {selectedItem.kind === 'video' ? (
                  <video
                    key={selectedItem.data.src}
                    src={selectedItem.data.src}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[65vh] w-full rounded-[1.3rem] bg-black object-contain"
                  />
                ) : (
                  <DabbiPhoto
                    photo={{ ...selectedItem.data, scale: 1 }}
                    eager
                    roundedClass="rounded-[1.3rem]"
                    className="max-h-[65vh] w-full"
                    imgClassName="!object-contain bg-[#FFF5F8] max-h-[65vh]"
                    allowMountClick={false}
                  />
                )}

                {activeItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + activeItems.length) % activeItems.length,
                        )
                      }
                      aria-label="Previous memory"
                      className="die-cut-sm absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-cocoa transition hover:scale-108"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % activeItems.length)
                      }
                      aria-label="Next memory"
                      className="die-cut-sm absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-cocoa transition hover:scale-108"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-1 px-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <div>
                  <h3 className="font-hand text-3xl leading-none font-bold text-cocoa">
                    {selectedItem.data.caption}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm font-semibold leading-relaxed text-cocoa-soft">
                    {selectedItem.data.note}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-butter px-3 py-1 text-xs font-extrabold text-cocoa">
                  {selectedIndex + 1} / {activeItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
