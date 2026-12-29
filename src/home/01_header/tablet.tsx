import { green } from '../shared/theme'
import { Icon } from '../shared/ui'
import type { HeaderProps } from './data'
import { HeaderShell, LanguageSwitch, LoginLink, MainNav } from './parts'

export default function HeaderTablet(props: HeaderProps) {
  const { navOpen, onToggleNav } = props
  return (
    <HeaderShell>
      <MainNav className={navOpen ? 'hnav open' : 'hnav'} {...props} />
      <LanguageSwitch {...props} compact />
      <LoginLink />
      <button
        type="button"
        className="hmenu"
        onClick={onToggleNav}
        aria-expanded={navOpen}
        aria-controls="mainnav"
        aria-label="Menu"
        style={{ cursor: 'pointer', border: 0, width: 46, height: 46, borderRadius: '50%', background: green, color: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}
      >
        <Icon size={22} strokeWidth={2.2} style={undefined}>
          <path d={navOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
        </Icon>
      </button>
    </HeaderShell>
  )
}
