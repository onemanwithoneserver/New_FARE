import { PageShell } from '../../../shared/PageShell'
import HireEmployeeHeader from './01_header'
import HireEmployeeHero from './02_hero'
import HireEmployeeProblems from './03_problems'
import HireEmployeeAdvantage from './04_advantage'
import HireEmployeeQuickPost from './05_quick_post'
import HireEmployeeTalentPool from './06_talent_pool'
import HireEmployeeProfileInside from './07_profile_inside'
import HireEmployeeInterviewTime from './08_interview_time'
import HireEmployeeFaq from './09_faq'
import HireEmployeeFooter from './10_footer'
import HireEmployeePromoBar from './11_promo_bar'

export default function HireAnEmployeePage() {
  return (
    <PageShell>
      <HireEmployeeHeader />
      <main id="top">
        <HireEmployeeHero />
        <HireEmployeeProblems />
        <HireEmployeeAdvantage />
        <HireEmployeeQuickPost />
        <HireEmployeeTalentPool />
        <HireEmployeeProfileInside />
        <HireEmployeeInterviewTime />
        <HireEmployeeFaq />
      </main>
      <HireEmployeeFooter />
      <HireEmployeePromoBar />
    </PageShell>
  )
}
