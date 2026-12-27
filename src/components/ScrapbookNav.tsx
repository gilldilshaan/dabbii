import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PawPrint } from './Doodles'

const NAV_ITEMS = [
  { href: '#meet-dabbi', label: 'Meet' },
  { href: '#treats', label: 'Treats' },
  { href: '#memories', label: 'Habits' },
  { href: '#throwback', label: 'Throwback' },
  { href: '#together', label: 'Together' },
  { href: '#album', label: 'Album' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#midnight', label: 'Door' },
  { href: '#letter', label: 'Letter' },
]

export function ScrapbookNav() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Scrapbook sections"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-4 left-1/2 z-40 max-w-[94vw] -translate-x-1/2"
        >
          <div className="die-cut-sm flex items-center gap-1 overflow-x-auto rounded-full bg-cream/95 px-2.5 py-1.5 backdrop-blur-md [scrollbar-width:none] sm:gap-1.5 sm:px-3">
            <a
              href="#top"
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-pink px-3 py-1 font-display text-sm font-bold text-cocoa transition hover:scale-105"
              aria-label="Back to top"
            >
              <PawPrint className="h-3.5 w-3.5 text-[#D8698A]" />
              <span className="hidden sm:inline">Dabbi</span>
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold text-cocoa/80 transition hover:bg-butter hover:text-cocoa sm:px-3"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
