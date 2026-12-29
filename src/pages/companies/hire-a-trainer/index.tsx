import { useState } from 'react'
import { PageShell } from '../../../shared/PageShell'
import HireTrainerHeader from './01_header'
import HireTrainerHero from './02_hero'
import HireTrainerDirectory from './03_directory'
import HireTrainerFooter from './04_footer'

export default function HireATrainerPage() {
  const [query, setQuery] = useState('')
  const [skill, setSkill] = useState('')
  const [segment, setSegment] = useState('')
  const [mode, setMode] = useState('')
  const [lang, setLang] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const handleReset = () => {
    setQuery('')
    setSkill('')
    setSegment('')
    setMode('')
    setLang('')
  }

  return (
    <PageShell>
      <HireTrainerHeader />
      <main id="top">
        <HireTrainerHero onSelectSkill={setSkill} />
        <HireTrainerDirectory
          query={query}
          onQuery={setQuery}
          skill={skill}
          onSkill={setSkill}
          segment={segment}
          onSegment={setSegment}
          mode={mode}
          onMode={setMode}
          lang={lang}
          onLang={setLang}
          filtersOpen={filtersOpen}
          onToggleFilters={() => setFiltersOpen((o) => !o)}
          onReset={handleReset}
        />
      </main>
      <HireTrainerFooter />
    </PageShell>
  )
}
