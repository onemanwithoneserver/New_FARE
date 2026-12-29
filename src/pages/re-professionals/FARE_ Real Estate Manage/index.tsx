import { PageShell } from '../../../shared/PageShell'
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

export default function FareRealEstateManagePage() {
  return (
    <PageShell>
      <Header currentPath="/" />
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
    </PageShell>
  )
}
