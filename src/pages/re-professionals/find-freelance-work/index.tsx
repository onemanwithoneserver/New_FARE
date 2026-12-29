import { PageShell } from '../../../shared/PageShell'
import Header from './01_header'
import Hero from './02_hero'
import Listings from './03_listings'
import Book from './04_book'
import Footer from './05_footer'
import PromoBar from './06_promo_bar'

export default function FindFreelanceWorkPage() {
  return (
    <PageShell>
      <Header />
      <Hero />
      <Listings />
      <Book />
      <Footer />
      <PromoBar />
    </PageShell>
  )
}
