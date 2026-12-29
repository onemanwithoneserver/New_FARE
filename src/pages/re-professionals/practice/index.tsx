import { PageShell } from '../../../shared/PageShell'
import Header from './01_header'
import Hero from './02_hero'
import Quizzes from './03_quizzes'
import Games from './04_games'
import Mentoring from './05_mentoring'
import Reviews from './06_reviews'
import Book from './07_book'
import Footer from './08_footer'
import PromoBar from './09_promo_bar'

export default function PracticePage() {
  return (
    <PageShell>
      <Header />
      <Hero />
      <Quizzes />
      <Games />
      <Mentoring />
      <Reviews />
      <Book />
      <Footer />
      <PromoBar />
    </PageShell>
  )
}
