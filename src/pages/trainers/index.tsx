import { PageShell } from '../../shared/PageShell'
import TrainersHeader from './01_header'
import TrainersHero from './02_hero'
import TrainersChallenges from './03_challenges'
import TrainersTools from './04_tools'
import TrainersNextStep from './05_next_step'
import TrainersCategories from './06_categories'
import TrainersDirectory from './07_directory'
import TrainersIndependent from './08_independent'
import TrainersWeek from './09_week'
import TrainersFaq from './10_faq'
import TrainersFooter from './11_footer'
import TrainersPromoBar from './12_promo_bar'

export default function TrainersPage() {
  return (
    <PageShell>
      <TrainersHeader />
      <main id="top">
        <TrainersHero />
        <TrainersChallenges />
        <TrainersTools />
        <TrainersNextStep />
        <TrainersCategories />
        <TrainersDirectory />
        <TrainersIndependent />
        <TrainersWeek />
        <TrainersFaq />
      </main>
      <TrainersFooter />
      <TrainersPromoBar />
    </PageShell>
  )
}
