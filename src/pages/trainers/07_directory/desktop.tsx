import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { darkGold, green, grey, sectionStyle, tight, wrap } from '../../../shared/theme'
import ddImage from '../../../assets/images/trainers/dd.jpg'
import dpImage from '../../../assets/images/trainers/dp.jpg'
import { directoryContent } from './data'

export default function TrainersDirectoryDesktop() {
  return (
    <section style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <Reveal>
        <div
          className="dirg"
          style={{
            ...wrap,
            background: '#EBF3F0',
            borderRadius: 8,
            padding: 'clamp(30px, 3.4cqw, 52px) clamp(20px, 4cqw, 56px)',
            display: 'grid',
            gap: '30px 56px',
            alignItems: 'center',
            boxShadow: '0 16px 38px -24px rgba(6,38,34,0.15)',
          }}
        >
          <div>
            <p style={{ margin: '0 0 8px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>
              {directoryContent.eyebrow}
            </p>
            <h2
              style={{
                margin: 0,
                color: green,
                fontWeight: 600,
                letterSpacing: tight,
                fontSize: 'clamp(28px, 2.9cqw, 42px)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              {directoryContent.title}
            </h2>
            <p style={{ margin: '14px 0 22px', fontSize: 19, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>
              {directoryContent.intro}
            </p>
            <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 12 }}>
              {directoryContent.bullets.map((bullet) => (
                <li
                  key={bullet}
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    gap: 11,
                    alignItems: 'flex-start',
                    fontSize: 18,
                    lineHeight: 1.45,
                    fontWeight: 600,
                    color: green,
                  }}
                >
                  <span style={{ paddingTop: 3 }}>
                    <Check aria-hidden="true" size={19} weight="bold" style={{ color: '#B8912F', display: 'block' }} />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure
            className="dgrab"
            style={{
              margin: 0,
              borderRadius: 8,
              overflow: 'hidden',
              background: '#FBF9F4',
              boxShadow: '0 14px 32px -20px rgba(6,38,34,0.16)',
            }}
          >
            <div
              style={{
                background: '#FFFFFF',
                borderBottom: '1px solid #E6DEC5',
                padding: '9px 14px',
                display: 'flex',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <span aria-hidden="true" className="ddots" style={{ display: 'flex', gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#E6DEC5' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#E6DEC5' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#E6DEC5' }} />
              </span>
              <span style={{ flex: 1, minWidth: 0, fontSize: 15, lineHeight: 1.3, fontWeight: 600, color: green }}>
                {directoryContent.windowTitle}
              </span>
              <span
                style={{
                  borderRadius: 999,
                  background: '#F4F0E5',
                  color: green,
                  fontSize: 15,
                  lineHeight: 1.3,
                  fontWeight: 600,
                  padding: '4px 11px',
                }}
              >
                {directoryContent.badge}
              </span>
            </div>
            <img
              className="dwide"
              alt={directoryContent.imageAlt}
              src={ddImage}
              style={{ width: '100%', height: 'auto', aspectRatio: '1240 / 1020' }}
            />
            <img
              className="dslim"
              alt={directoryContent.imageAlt}
              src={dpImage}
              style={{ width: '100%', height: 'auto', aspectRatio: '752 / 966' }}
            />
          </figure>
        </div>
      </Reveal>
    </section>
  )
}
