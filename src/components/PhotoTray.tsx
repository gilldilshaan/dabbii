import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ImagePlus, Plus, Trash2, X } from 'lucide-react'
import { usePhotos } from '../context/PhotoContext'
import { PawPrint } from './Doodles'

const SLOTS = [
  {
    key: 'dabbi-24',
    label: 'Hero portrait (dabbi-24.jpeg)',
    usedIn: 'Hero blob portrait & Album',
  },
  {
    key: 'dabbi-30',
    label: 'Meet portrait (dabbi-30.jpeg)',
    usedIn: 'Meet Dabbi & Album',
  },
]

export function PhotoTray() {
  const {
    isTrayOpen,
    setTrayOpen,
    overrides,
    missingSlots,
    setSlotFile,
    clearSlot,
    addExtraFile,
  } = usePhotos()

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({})
  const extraRef = useRef<HTMLInputElement | null>(null)

  const hasAnyMissing =
    (missingSlots['dabbi-24'] && !overrides['dabbi-24']) ||
    (missingSlots['dabbi-30'] && !overrides['dabbi-30'])

  return (
    <>
      {/* Discreet bottom-right scrapbook photo button */}
      <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
        <button
          type="button"
          onClick={() => setTrayOpen(true)}
          aria-label="Manage Dabbi's photos"
          className={`kawaii-btn group flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold text-cocoa ${
            hasAnyMissing ? 'bg-pink' : 'bg-white'
          }`}
        >
          <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white text-pink-deep">
            <ImagePlus className="h-3.5 w-3.5" />
            {hasAnyMissing && (
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 animate-pulse rounded-full border-2 border-white bg-[#E86D8E]" />
            )}
          </span>
          <span className="hidden sm:inline">
            {hasAnyMissing ? "Add Dabbi's photos!" : 'Photos'}
          </span>
        </button>
      </div>

      {/* Slide-up scrapbook drawer */}
      <AnimatePresence>
        {isTrayOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-cocoa/45 p-4 backdrop-blur-xs sm:items-center"
            onClick={() => setTrayOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Add Dabbi's real photographs"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="die-cut relative w-full max-w-lg rounded-[2rem] bg-cream p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setTrayOpen(false)}
                aria-label="Close photo drawer"
                className="kawaii-btn absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-pink text-cocoa"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pink">
                  <PawPrint className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-cocoa">
                    Dabbi&apos;s real photographs
                  </h2>
                  <p className="text-xs font-semibold text-cocoa-soft">
                    Pick his photos to preview live right away — nothing leaves your device.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {SLOTS.map((slot) => {
                  const preview = overrides[slot.key]
                  const isMissing = missingSlots[slot.key] && !preview

                  return (
                    <div
                      key={slot.key}
                      className="flex items-center gap-3.5 rounded-2xl border-2 border-white bg-white/90 p-3 shadow-xs"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-pink/40">
                        {preview ? (
                          <img
                            src={preview}
                            alt={`Preview for ${slot.label}`}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-pink-deep/65">
                            <PawPrint className="h-6 w-6" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-sm font-extrabold text-cocoa">
                            {slot.label}
                          </p>
                          {preview ? (
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-mint px-2 py-0.5 text-[10px] font-extrabold text-cocoa">
                              <Check className="h-2.5 w-2.5" /> Loaded
                            </span>
                          ) : isMissing ? (
                            <span className="rounded-full bg-butter px-2 py-0.5 text-[10px] font-extrabold text-cocoa">
                              Waiting
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-cocoa-soft">
                          {slot.usedIn}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <input
                          ref={(el) => {
                            inputRefs.current[slot.key] = el
                          }}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) setSlotFile(slot.key, file)
                            e.target.value = ''
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => inputRefs.current[slot.key]?.click()}
                          className="cursor-pointer rounded-full bg-sky px-3.5 py-1.5 text-xs font-extrabold text-cocoa transition hover:bg-pink"
                        >
                          {preview ? 'Replace' : 'Choose'}
                        </button>
                        {preview && (
                          <button
                            type="button"
                            onClick={() => clearSlot(slot.key)}
                            aria-label={`Remove preview for ${slot.label}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-cocoa-soft transition hover:bg-pink hover:text-cocoa"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}

                <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-cocoa/20 bg-lavender/45 px-4 py-3">
                  <div>
                    <p className="text-sm font-extrabold text-cocoa">
                      Add another memory photo
                    </p>
                    <p className="text-xs font-semibold text-cocoa-soft">
                      Appends a new Polaroid to the album gallery.
                    </p>
                  </div>
                  <input
                    ref={extraRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) addExtraFile(file)
                      e.target.value = ''
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => extraRef.current?.click()}
                    className="kawaii-btn inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#F48CA8] px-4 py-2 text-xs font-extrabold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </div>
              </div>

              <p className="mt-4 rounded-2xl bg-butter/65 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-cocoa">
                For permanent Vercel deployment, copy Dabbi&apos;s real files into{' '}
                <code className="rounded bg-white px-1 py-0.5 font-sans font-extrabold text-cocoa">
                  public/images/dabbi-1.jpg
                </code>{' '}
                and{' '}
                <code className="rounded bg-white px-1 py-0.5 font-sans font-extrabold text-cocoa">
                  dabbi-2.jpg
                </code>
                .
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
