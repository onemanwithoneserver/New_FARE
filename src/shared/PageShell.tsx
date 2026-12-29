import { useRef, type ReactNode } from 'react'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/500.css'
import '@fontsource/figtree/600.css'
import '@fontsource/noto-sans-telugu/400.css'
import '@fontsource/noto-sans-telugu/600.css'
import '@fontsource/noto-sans-devanagari/400.css'
import '@fontsource/noto-sans-devanagari/600.css'
import { DeviceContext, useContainerDevice } from './device'
import { FloatingRouteBar } from './FloatingRouteBar'
import { useGsapPagePolish } from './gsapPolish'
import { usePageNavigation } from './navigation'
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
        className="@container/pg [font-family:'Figtree','Noto_Sans_Telugu','Noto_Sans_Devanagari',system-ui,sans-serif] [background:radial-gradient(1200px_640px_at_88%_-6%,rgba(230,194,88,0.08),transparent_62%),radial-gradient(900px_520px_at_8%_18%,rgba(27,118,107,0.055),transparent_60%),#FBF9F4] text-[#0A3D37] overflow-clip"
      >
        <DeviceContext value={device}>{children}</DeviceContext>
        <FloatingRouteBar />
      </div>
    </div>
  )
}
