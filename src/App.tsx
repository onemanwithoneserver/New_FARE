import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import Header, { type ViewMode } from './Components/Header'
import MobileViewport from './Components/MobileViewport'
import Home from './home'
import { deviceFor } from './home/shared/device'

const onResize = (callback: () => void) => {
  window.addEventListener('resize', callback)
  return () => window.removeEventListener('resize', callback)
}

function App() {
  const [showToolbar, setShowToolbar] = useState(true)
  const [viewMode, setViewMode] = useState<ViewMode | null>(null)
  const windowDevice = useSyncExternalStore(onResize, () => deviceFor(window.innerWidth))
  const [view, setView] = useState('home')

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key.toLowerCase() === 'm' && !event.repeat) {
        event.preventDefault()
        setShowToolbar((visible) => !visible)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-dvh flex-col overflow-hidden">
        <AnimatePresence initial={false}>
          {showToolbar && (
            <motion.div
              initial={{ height: 0, overflow: 'hidden' }}
              // Overflow is released once expanded so the view dropdown is not clipped.
              animate={{ height: 'auto', transitionEnd: { overflow: 'visible' } }}
              exit={{ height: 0, overflow: 'hidden' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="relative z-[100] shrink-0"
            >
              <Header
                viewMode={viewMode ?? windowDevice}
                onViewModeChange={setViewMode}
                view={view}
                onViewChange={setView}
                onClose={() => setShowToolbar(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="min-h-0 flex-1">
          <MobileViewport mode={viewMode}>
            <Home />
          </MobileViewport>
        </div>
      </div>
    </MotionConfig>
  )
}

export default App
