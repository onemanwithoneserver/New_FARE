import { PageShell } from '../../shared/PageShell'
import Header from './01_header'
import Hero from './02_hero'
import Channels from './03_channels'
import Paths from './04_paths'
import Visit from './05_visit'
import Footer from './06_footer'

export default function ContactUsPage() {
  return (
    <PageShell>
      <Header />
      <Hero />
      <Channels />
      <Paths />
      <Visit />
      <Footer />
    </PageShell>
  )
}
