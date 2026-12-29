import type { HeaderProps } from './data'
import { HeaderShell, LanguageSwitch, LoginLink, MainNav } from './parts'

export default function HeaderDesktop(props: HeaderProps) {
  return (
    <HeaderShell>
      <MainNav className="hnav" {...props} />
      <LanguageSwitch {...props} />
      <LoginLink />
    </HeaderShell>
  )
}
