import { Menu, X } from 'lucide-react'
import { green } from '../../../../shared/theme'
import type { HeaderProps } from './data'
import { HeaderShell, LanguageSwitch, LoginLink, MainNav } from './parts'

export default function HeaderTablet(props: HeaderProps) {
  const { navOpen, onToggleNav } = props
  return (
    <HeaderShell>
      <MainNav className={navOpen ? 'hnav open' : 'hnav'} {...props} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 'none' }}>
        <LanguageSwitch {...props} compact />
        <LoginLink />
        <button
          type="button"
          className="hmenu"
          onClick={onToggleNav}
          aria-expanded={navOpen}
          aria-controls="mainnav"
          aria-label="Menu"
          style={{
            cursor: 'pointer',
            border: 0,
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: green,
            color: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.2s ease, transform 0.2s ease',
          }}
        >
          {navOpen ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
        </button>
      </div>
    </HeaderShell>
  )
}
