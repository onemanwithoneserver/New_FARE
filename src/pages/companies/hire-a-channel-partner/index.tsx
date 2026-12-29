import { PageShell } from '../../../shared/PageShell'
import HireChannelPartnerHeader from './01_header'
import HireChannelPartnerHero from './02_hero'
import HireChannelPartnerQuiz from './03_quiz'
import HireChannelPartnerNewPartners from './04_new_partners'
import HireChannelPartnerCourse from './05_project_course'
import HireChannelPartnerExisting from './06_existing_partners'
import HireChannelPartnerBuyerCards from './07_buyer_cards'
import HireChannelPartnerCoCreate from './08_co_create'
import HireChannelPartnerCta from './09_cta'
import HireChannelPartnerFaq from './10_faq'
import HireChannelPartnerFooter from './11_footer'
import HireChannelPartnerPromoBar from './12_promo_bar'

export default function HireAChannelPartnerPage() {
  return (
    <PageShell>
      <HireChannelPartnerHeader />
      <main id="top">
        <HireChannelPartnerHero />
        <HireChannelPartnerQuiz />
        <HireChannelPartnerNewPartners />
        <HireChannelPartnerCourse />
        <HireChannelPartnerExisting />
        <HireChannelPartnerBuyerCards />
        <HireChannelPartnerCoCreate />
        <HireChannelPartnerCta />
        <HireChannelPartnerFaq />
      </main>
      <HireChannelPartnerFooter />
      <HireChannelPartnerPromoBar />
    </PageShell>
  )
}
