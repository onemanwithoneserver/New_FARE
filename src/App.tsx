import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Header, { type ViewMode } from './components/Header'
import MobileViewport from './components/MobileViewport'
import ContactUsPage from './pages/contact-us'
import FareRealEstateManagePage from './pages/re-professionals/FARE_ Real Estate Manage'
import FindAJobPage from './pages/re-professionals/find-a-job'
import FindFreelanceWorkPage from './pages/re-professionals/find-freelance-work'
import HireAChannelPartnerPage from './pages/companies/hire-a-channel-partner'
import HireAnEmployeePage from './pages/companies/hire-an-employee'
import HireAssociatesLeadsPage from './pages/companies/hire-associates-leads'
import HireATrainerPage from './pages/companies/hire-a-trainer'
import Home from './pages/home'
import Home02 from './pages/home-02'
import { deviceFor } from './shared/device'
import { LanguageProvider } from './shared/LanguageProvider'
import { NavigationContext, pageForPath, pagePaths, pageTitles, scrollToHash, type PageViewId } from './shared/navigation'
import ImproveTeamPerformancePage from './pages/companies/improve-team-performance'
import LearnPage from './pages/re-professionals/learn'
import PracticePage from './pages/re-professionals/practice'
import TrainersPage from './pages/trainers'
import Trainers02Page from './pages/trainers-02'

const onResize = (callback: () => void) => {
  window.addEventListener('resize', callback)
  return () => window.removeEventListener('resize', callback)
}

function renderActivePage(view: PageViewId) {
  switch (view) {
    case 'fare-real-estate-manage':
      return <FareRealEstateManagePage />
    case 'find-a-job':
      return <FindAJobPage />
    case 'find-freelance-work':
      return <FindFreelanceWorkPage />
    case 'learn':
      return <LearnPage />
    case 'practice':
      return <PracticePage />
    case 'trainers':
      return <TrainersPage />
    case 'trainers-02':
      return <Trainers02Page />
    case 'contact-us':
      return <ContactUsPage />
    case 'hire-an-employee':
      return <HireAnEmployeePage />
    case 'hire-a-channel-partner':
      return <HireAChannelPartnerPage />
    case 'hire-a-trainer':
      return <HireATrainerPage />
    case 'hire-associates-leads':
      return <HireAssociatesLeadsPage />
    case 'improve-team-performance':
      return <ImproveTeamPerformancePage />
    case 'home-02':
      return <Home02 />
    case 'home':
    default:
      return <Home />
  }
}

function App() {
  const [showToolbar, setShowToolbar] = useState(true)
  const [viewMode, setViewMode] = useState<ViewMode | null>(null)
  const [quizBarMinimized, setQuizBarMinimized] = useState(false)
  const windowDevice = useSyncExternalStore(onResize, () => deviceFor(window.innerWidth))
  const location = useLocation()
  const navigate = useNavigate()
  const view = pageForPath(location.pathname)
  const viewportRef = useRef<HTMLDivElement>(null)

  const handleNavigate = useCallback(
    (nextPage: PageViewId, hash?: string) => {
      const targetUrl = `${pagePaths[nextPage]}${hash ?? ''}`
      navigate(targetUrl)
      requestAnimationFrame(() => {
        if (hash) {
          scrollToHash(hash)
        } else {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          viewportRef.current?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
        }
      })
    },
    [navigate],
  )

  useEffect(() => {
    document.title = pageTitles[view]
  }, [view])

  useEffect(() => {
    if (location.hash) {
      scrollToHash(location.hash)
    }
  }, [location.pathname, location.hash])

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
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <NavigationContext value={{ activePage: view, onNavigate: handleNavigate, quizBarMinimized, setQuizBarMinimized }}>
          <div className="flex h-dvh flex-col overflow-hidden">
            <AnimatePresence initial={false}>
              {showToolbar && (
                <motion.div
                  initial={{ height: 0, overflow: 'hidden' }}
                  animate={{ height: 'auto', transitionEnd: { overflow: 'visible' } }}
                  exit={{ height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="relative z-[100] shrink-0"
                >
                  <Header
                    viewMode={viewMode ?? windowDevice}
                    onViewModeChange={setViewMode}
                    view={view}
                    onViewChange={(next) => handleNavigate(next as PageViewId)}
                    onClose={() => setShowToolbar(false)}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="min-h-0 flex-1">
              <MobileViewport ref={viewportRef} mode={viewMode}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={view}
                    initial={{ opacity: 0, y: 10, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -6, filter: 'blur(2px)' }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {renderActivePage(view)}
                  </motion.div>
                </AnimatePresence>
              </MobileViewport>
            </div>
          </div>
        </NavigationContext>
      </MotionConfig>
    </LanguageProvider>
  )
}

export default App
