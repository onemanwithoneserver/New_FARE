import { PageShell } from '../../../shared/PageShell'
import Header from './01_header'
import Hero from './02_hero'
import Webinars from './03_webinars'
import Courses from './04_courses'
import Book from './05_book'
import Footer from './06_footer'
import PromoBar from './07_promo_bar'

export default function LearnPage() {
  return (
    <PageShell>
      <Header />
      <Hero />
      <Webinars />
      <Courses />
      <Book />
      <Footer />
      <PromoBar />
    </PageShell>
  )
}
