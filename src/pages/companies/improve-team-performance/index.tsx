import { PageShell } from '../../../shared/PageShell'
import ImproveTeamHeader from './01_header'
import ImproveTeamHero from './02_hero'
import ImproveTeamGap from './03_gap'
import ImproveTeamDailyHabits from './04_daily_habits'
import ImproveTeamCta from './05_cta'
import ImproveTeamFooter from './06_footer'
import ImproveTeamPromoBar from './07_promo_bar'

export default function ImproveTeamPerformancePage() {
  return (
    <PageShell>
      <ImproveTeamHeader />
      <main id="top">
        <ImproveTeamHero />
        <ImproveTeamGap />
        <ImproveTeamDailyHabits />
        <ImproveTeamCta />
      </main>
      <ImproveTeamFooter />
      <ImproveTeamPromoBar />
    </PageShell>
  )
}
