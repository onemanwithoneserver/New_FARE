import { PageShell } from '../../../shared/PageShell'
import HireAssociatesHeader from './01_header'
import HireAssociatesHero from './02_hero'
import HireAssociatesProfiles from './03_profiles'
import HireAssociatesEngage from './04_engage'
import HireAssociatesWays from './05_ways'
import HireAssociatesCta from './06_cta'
import HireAssociatesFooter from './07_footer'
import HireAssociatesPromoBar from './08_promo_bar'

export default function HireAssociatesLeadsPage() {
  return (
    <PageShell>
      <HireAssociatesHeader />
      <main id="top">
        <HireAssociatesHero />
        <HireAssociatesProfiles />
        <HireAssociatesEngage />
        <HireAssociatesWays />
        <HireAssociatesCta />
      </main>
      <HireAssociatesFooter />
      <HireAssociatesPromoBar />
    </PageShell>
  )
}
