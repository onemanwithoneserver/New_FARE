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
import { green } from './theme'

export function PageShell({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null)
  const device = useContainerDevice(pageRef)

  return (
    <div className="fare-site">
      <div
        ref={pageRef}
        style={{
          fontFamily: "'Figtree', 'Noto Sans Telugu', 'Noto Sans Devanagari', system-ui, sans-serif",
          background: '#FBFAF6',
          color: green,
          overflow: 'clip',
          container: 'pg / inline-size',
        }}
      >
        <DeviceContext value={device}>{children}</DeviceContext>
      </div>
    </div>
  )
}
