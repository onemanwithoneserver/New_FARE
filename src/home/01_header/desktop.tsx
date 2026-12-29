import type { HeaderProps } from './data'
import { HeaderShell, LanguageSwitch, LoginLink, MainNav } from './parts'

export default function HeaderDesktop(props: HeaderProps) {
  return (
    <HeaderShell>
      <MainNav className="hnav" {...props} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 'none' }}>
        <LanguageSwitch {...props} />
        <LoginLink />
      </div>
    </HeaderShell>
  )
}
