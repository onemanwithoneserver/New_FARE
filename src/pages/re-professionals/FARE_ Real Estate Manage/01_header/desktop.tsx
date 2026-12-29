import type { HeaderProps } from './data'
import { HeaderShell, LanguageSwitch, LoginLink, MainNav } from './parts'

export default function HeaderDesktop(props: HeaderProps) {
  return (
    <HeaderShell
      isScrolled={props.isScrolled}
      nav={<MainNav className="hnav" {...props} />}
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 'none' }}>
          <LanguageSwitch {...props} compact={props.isScrolled} />
          <LoginLink />
        </div>
      }
    />
  )
}
