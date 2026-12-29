import { useRef, type ReactNode } from 'react'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/500.css'
import '@fontsource/figtree/600.css'
import '@fontsource/noto-sans-telugu/400.css'
import '@fontsource/noto-sans-telugu/600.css'
import '@fontsource/noto-sans-devanagari/400.css'
import '@fontsource/noto-sans-devanagari/600.css'
import './home.css'
import './pages.css'
import { DeviceContext, useContainerDevice } from './device'
import { FloatingRouteBar } from './FloatingRouteBar'
import { useGsapPagePolish } from './gsapPolish'
import { usePageNavigation } from './navigation'
import { canvas, green } from './theme'
import { useDomTranslator, useLanguage } from './useI18n'

export function PageShell({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null)
  const device = useContainerDevice(pageRef)
  const { language } = useLanguage()
  const { activePage } = usePageNavigation()
  useGsapPagePolish(pageRef)
  useDomTranslator(pageRef, language, activePage)

  return (
    <div className="fare-site">
      <div
        ref={pageRef}
        style={{
          fontFamily: "'Figtree', 'Noto Sans Telugu', 'Noto Sans Devanagari', system-ui, sans-serif",
          background: `radial-gradient(1200px 640px at 88% -6%, rgba(230, 194, 88, 0.08), transparent 62%), radial-gradient(900px 520px at 8% 18%, rgba(27, 118, 107, 0.055), transparent 60%), ${canvas}`,
          color: green,
          overflow: 'clip',
          container: 'pg / inline-size',
        }}
      >
        <DeviceContext value={device}>{children}</DeviceContext>
        <FloatingRouteBar />
      </div>
    </div>
  )
}
