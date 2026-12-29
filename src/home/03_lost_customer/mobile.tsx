import { darkGold, green, line, tight } from '../shared/theme'
import { stages } from './data'
import { LostSection } from './parts'

export default function LostCustomerMobile() {
  return (
    <LostSection>
      <ul className="zps" style={{ margin: '26px 0 0', padding: 0 }}>
        {stages.map(({ name, quote }) => (
          <li key={name} style={{ listStyle: 'none', borderTop: line(0.22), padding: '14px 0' }}>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{name}</p>
            <p style={{ margin: '3px 0 0', fontSize: 22, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: green }}>{quote}</p>
          </li>
        ))}
      </ul>
    </LostSection>
  )
}
