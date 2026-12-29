import { green, h2, line, sectionStyle, tight, wrap } from '../shared/theme'
import { Button } from '../shared/ui'
import { goals, register, title } from './data'

export default function StartHereDesktop() {
  return (
    <section style={sectionStyle}>
      <div className="zgo" style={{ ...wrap, display: 'grid' }}>
        <div>
          <h2 style={h2}>{title}</h2>
          <div style={{ marginTop: 26 }}>
            <Button href={register.href}>{register.label}</Button>
          </div>
        </div>
        <ul style={{ margin: 0, padding: 0, borderBottom: line(0.22) }}>
          {goals.map((goal) => (
            <li key={goal} style={{ listStyle: 'none', borderTop: line(0.22), padding: '10px 0', fontSize: 'clamp(21px, 1.9cqw, 27px)', lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, color: green }}>
              {goal}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
