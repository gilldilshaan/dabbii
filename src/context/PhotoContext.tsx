import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { DabbiPhoto } from '../data/dabbi'

interface PhotoContextValue {
  /** Local browser-only object URLs keyed by slotKey ('dabbi-1', 'dabbi-2', etc.) */
  overrides: Record<string, string>
  /** Extra Polaroid entries added via local preview picker */
  extraPhotos: DabbiPhoto[]
  /** Open state for the discreet photo upload drawer */
  isTrayOpen: boolean
  setTrayOpen: (open: boolean) => void
  /** Assign a local image file to a slot (e.g. 'dabbi-1' or 'dabbi-2') */
  setSlotFile: (slotKey: string, file: File) => void
  /** Add an additional local photo into the scrapbook album */
  addExtraFile: (file: File) => void
  /** Remove an override for a slot */
  clearSlot: (slotKey: string) => void
  /** Resolve final image src for a photo entry */
  resolveSrc: (photo: DabbiPhoto) => string
  /** Track which slotKeys failed to load from /images/ */
  missingSlots: Record<string, boolean>
  markSlotMissing: (slotKey: string, missing: boolean) => void
}

const PhotoContext = createContext<PhotoContextValue | null>(null)

export function PhotoProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<Record<string, string>>({})
  const [extraPhotos, setExtraPhotos] = useState<DabbiPhoto[]>([])
  const [isTrayOpen, setTrayOpen] = useState(false)
  const [missingSlots, setMissingSlots] = useState<Record<string, boolean>>({})
  const createdUrls = useRef<string[]>([])

  useEffect(() => {
    const urls = createdUrls.current
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  const setSlotFile = useCallback((slotKey: string, file: File) => {
    if (!file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    createdUrls.current.push(url)
    setOverrides((prev) => ({ ...prev, [slotKey]: url }))
    setMissingSlots((prev) => ({ ...prev, [slotKey]: false }))
  }, [])

  const clearSlot = useCallback((slotKey: string) => {
    setOverrides((prev) => {
      const next = { ...prev }
      delete next[slotKey]
      return next
    })
  }, [])

  const addExtraFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    createdUrls.current.push(url)
    const id = `extra-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    const tapeChoices: DabbiPhoto['tapeColor'][] = ['blush', 'sage', 'lavender', 'peach']
    const nextTape = tapeChoices[Math.floor(Math.random() * tapeChoices.length)]
    const rot = Number(((Math.random() - 0.5) * 5).toFixed(1))

    setExtraPhotos((prev) => [
      ...prev,
      {
        id,
        slotKey: id,
        src: url,
        alt: 'A cherished photograph of Dabbi',
        caption: 'Another favourite Dabbi moment',
        note: 'Added to this scrapbook preview. To save it permanently for deployment, place the file in public/images/ and list it in src/data/dabbi.ts.',
        tag: 'moment',
        objectPosition: 'center center',
        rotation: rot,
        tapeColor: nextTape,
        aspect: 'aspect-[4/4.2]',
        dateHint: 'Added preview',
      },
    ])
  }, [])

  const resolveSrc = useCallback(
    (photo: DabbiPhoto) => overrides[photo.slotKey] ?? photo.src,
    [overrides],
  )

  const markSlotMissing = useCallback((slotKey: string, missing: boolean) => {
    setMissingSlots((prev) => {
      if (prev[slotKey] === missing) return prev
      return { ...prev, [slotKey]: missing }
    })
  }, [])

  const value = useMemo(
    () => ({
      overrides,
      extraPhotos,
      isTrayOpen,
      setTrayOpen,
      setSlotFile,
      addExtraFile,
      clearSlot,
      resolveSrc,
      missingSlots,
      markSlotMissing,
    }),
    [
      overrides,
      extraPhotos,
      isTrayOpen,
      setSlotFile,
      addExtraFile,
      clearSlot,
      resolveSrc,
      missingSlots,
      markSlotMissing,
    ],
  )

  return <PhotoContext.Provider value={value}>{children}</PhotoContext.Provider>
}

export function usePhotos() {
  const ctx = useContext(PhotoContext)
  if (!ctx) {
    throw new Error('usePhotos must be used within a PhotoProvider')
  }
  return ctx
}
