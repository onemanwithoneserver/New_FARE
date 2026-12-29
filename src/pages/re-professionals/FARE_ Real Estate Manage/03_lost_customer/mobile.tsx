import { ArrowsClockwise, MapPin, PhoneCall, Scales, SealCheck, UsersThree } from '@phosphor-icons/react'
import { darkGold, green, tight } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { stages } from './data'
import { LostSection } from './parts'

const stageIcons = [UsersThree, PhoneCall, ArrowsClockwise, MapPin, Scales, SealCheck]

export default function LostCustomerMobile() {
  return (
    <LostSection>
      <ul className="zps" style={{ margin: '26px 0 0', padding: 0, display: 'grid', gap: 10 }}>
        {stages.map(({ name, quote }, i) => {
          const StageIcon = stageIcons[i] ?? UsersThree
          return (
            <li
              key={name}
              style={{
                listStyle: 'none',
                background: '#EBF3F0',
                borderRadius: 8,
                padding: '16px 18px',
                boxShadow: '0 10px 24px -16px rgba(6,38,34,0.14)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 13,
              }}
            >
              <IconBadge size={36} radius={8} background="#FFFFFF" color={darkGold} style={{ marginTop: 2 }}>
                <StageIcon size={18} weight="duotone" />
              </IconBadge>
              <div>
                <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.35, fontWeight: 600, color: darkGold }}>{name}</p>
                <p style={{ margin: '4px 0 0', fontSize: 20.5, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: green }}>{quote}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </LostSection>
  )
}
