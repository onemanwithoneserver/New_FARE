import { PageShell } from '../../../shared/PageShell'
import Header from './01_header'
import Hero from './02_hero'
import Profile from './03_profile'
import Jobs from './04_jobs'
import Grow from './05_grow'
import Book from './06_book'
import Footer from './07_footer'
import PromoBar from './08_promo_bar'

export default function FindAJobPage() {
  return (
    <PageShell>
      <Header />
      <Hero />
      <Profile />
      <Jobs />
      <Grow />
      <Book />
      <Footer />
      <PromoBar />
    </PageShell>
  )
}
