import { FileCheck2, MapPin, PhoneCall, RefreshCw, Scale, Users } from 'lucide-react'
import { darkGold, green, ring, tight } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { stages } from './data'
import { LostSection } from './parts'

const stageIcons = [Users, PhoneCall, RefreshCw, MapPin, Scale, FileCheck2]

export default function LostCustomerMobile() {
  return (
    <LostSection>
      <ul className="zps" style={{ margin: '26px 0 0', padding: 0, display: 'grid', gap: 10 }}>
        {stages.map(({ name, quote }, i) => {
          const StageIcon = stageIcons[i] ?? Users
          return (
            <li
              key={name}
              style={{
                listStyle: 'none',
                background: '#F0F5F2',
                borderRadius: 14,
                padding: '16px 18px',
                boxShadow: ring(0.09),
                display: 'flex',
                alignItems: 'flex-start',
                gap: 13,
              }}
            >
              <IconBadge size={34} radius={9} background="#FFFFFF" color={darkGold} borderColor="rgba(11,59,54,0.09)" style={{ marginTop: 2 }}>
                <StageIcon size={16} strokeWidth={2} />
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
