import type { HeaderProps } from './data'
import { HamburgerButton, HeaderShell, LanguageSwitch, LoginLink, MobileNavDrawer } from './parts'

export default function HeaderTablet(props: HeaderProps) {
  const closeDrawer = () => {
    if (props.openMenu === 'mob') props.onToggleMenu('mob')
  }

  return (
    <HeaderShell
      compact
      isScrolled={props.isScrolled}
      nav={props.isScrolled ? <HamburgerButton openMenu={props.openMenu} onToggleMenu={props.onToggleMenu} /> : undefined}
      actions={
        <div className="flex items-center gap-[6px] flex-none">
          <LanguageSwitch {...props} compact />
          <LoginLink isScrolled={props.isScrolled} />
          {!props.isScrolled && <HamburgerButton openMenu={props.openMenu} onToggleMenu={props.onToggleMenu} />}
        </div>
      }
      drawer={<MobileNavDrawer openMenu={props.openMenu} onClose={closeDrawer} currentPath={props.currentPath} />}
    />
  )
}
