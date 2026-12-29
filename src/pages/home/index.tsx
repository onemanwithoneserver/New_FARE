import { useRef } from 'react'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/500.css'
import '@fontsource/figtree/600.css'
import '@fontsource/noto-sans-telugu/400.css'
import '@fontsource/noto-sans-telugu/600.css'
import '@fontsource/noto-sans-devanagari/400.css'
import '@fontsource/noto-sans-devanagari/600.css'
import '../../shared/home.css'
import Header from './01_header'
import Hero from './02_hero'
import LostCustomer from './03_lost_customer'
import Pillars from './04_pillars'
import Experience from './05_experience'
import Segments from './06_segments'
import Roles from './07_roles'
import Profile from './08_profile'
import StartHere from './09_start_here'
import Trainers from './10_trainers'
import Companies from './11_companies'
import Journey from './12_journey'
import Footer from './13_footer'
import QuizBar from './14_quiz_bar'
import { DeviceContext, useContainerDevice } from '../../shared/device'
import { green } from '../../shared/theme'

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null)
  const device = useContainerDevice(pageRef)

  return (
    <div className="fare-site">
      <div
        ref={pageRef}
        style={{ fontFamily: "'Figtree', 'Noto Sans Telugu', 'Noto Sans Devanagari', system-ui, sans-serif", background: '#FBFAF6', color: green, overflow: 'clip', container: 'pg / inline-size' }}
      >
        <DeviceContext value={device}>
          <Header />
          <Hero />
          <LostCustomer />
          <Pillars />
          <Experience />
          <Segments />
          <Roles />
          <Profile />
          <StartHere />
          <Trainers />
          <Companies />
          <Journey />
          <Footer />
          <QuizBar />
        </DeviceContext>
      </div>
    </div>
  )
}
