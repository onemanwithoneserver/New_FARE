import { Award, Presentation, Trophy } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { gold, green, h2, h3Small, wrap } from '../../../../shared/theme'
import { ArrowIcon, IconBadge } from '../../../../shared/ui'
import { grow } from './data'

const growIcons = [Trophy, Presentation, Award]

export default function FindAJobGrowDesktop() {
  return (
    <section
      id="grow"
      style={{
        background: `linear-gradient(145deg, #08302C 0%, ${green} 58%, #104842 100%)`,
        marginTop: 'clamp(56px, 5.6cqw, 82px)',
        padding: 'clamp(56px, 5.6cqw, 82px) clamp(20px, 3.4cqw, 48px)',
      }}
    >
      <div style={wrap}>
        <Reveal>
          <h2 style={{ ...h2, color: '#FFFFFF' }}>
            {grow.title}
            <span style={{ display: 'block', color: gold }}>{grow.highlight}</span>
          </h2>
          <ul className="z3b" style={{ margin: 'clamp(30px, 3.2cqw, 46px) 0 0', padding: 0, display: 'grid', gap: '28px clamp(20px, 2.6cqw, 38px)' }}>
            {grow.items.map((item, idx) => {
              const ItemIcon = growIcons[idx] ?? Trophy
              return (
                <li key={item.title} style={{ listStyle: 'none', borderTop: `3px solid ${gold}`, paddingTop: 18 }}>
                  <IconBadge size={38} radius={10} background="rgba(227,195,90,0.14)" color={gold} borderColor="rgba(227,195,90,0.26)" style={{ marginBottom: 14 }}>
                    <ItemIcon size={18} strokeWidth={1.9} />
                  </IconBadge>
                  <h3 style={{ ...h3Small, color: '#FFFFFF' }}>{item.title}</h3>
                  <p style={{ margin: '7px 0 0', fontSize: 17.5, lineHeight: 1.55, color: '#D9E3DF', textWrap: 'pretty' }}>{item.text}</p>
                  <SmartLink
                    href={item.href}
                    className="fare-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      marginTop: 12,
                      padding: '6px 0',
                      fontSize: 16.5,
                      lineHeight: 1.4,
                      fontWeight: 600,
                      color: gold,
                      textUnderlineOffset: 5,
                    }}
                  >
                    <span>{item.action}</span>
                    <ArrowIcon size={15} />
                  </SmartLink>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
