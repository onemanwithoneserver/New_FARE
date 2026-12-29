import { Buildings, Heartbeat, Info, Medal, PhoneCall, ShieldCheck, Star, TrendUp, VideoCamera } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { HoverCard } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
import { darkGold, green, sectionStyle, tight, wrap } from '../../../../shared/theme'
import profileDesktopImg from '../../../../assets/images/hire-an-employee/pd.jpg'
import profileMobileImg from '../../../../assets/images/hire-an-employee/pm.jpg'
import { profileInsideContent, profileInsideItems, type ProfileInsideIconId } from './data'

const iconMap: Record<ProfileInsideIconId, ReactNode> = {
  identity: <ShieldCheck size={24} weight="duotone" />,
  homes: <Buildings size={24} weight="duotone" />,
  skills: <Medal size={24} weight="duotone" />,
  scores: <PhoneCall size={24} weight="duotone" />,
  sales: <TrendUp size={24} weight="duotone" />,
  wins: <Star size={24} weight="duotone" />,
  advocacy: <Heartbeat size={24} weight="duotone" />,
  videos: <VideoCamera size={24} weight="duotone" />,
}

export default function HireEmployeeProfileInsideDesktop() {
  return (
    <section style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <Reveal>
        <div
          className="dirg"
          style={{
            ...wrap,
            background: '#F4F0E5',
            borderRadius: 8,
            padding: 'clamp(28px, 3.2cqw, 48px) clamp(18px, 3.4cqw, 48px)',
            display: 'grid',
            gap: '30px 50px',
            alignItems: 'center',
          }}
        >
          <div>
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
              {profileInsideContent.title}
            </h2>
            <p style={{ margin: '14px 0 24px', fontSize: 19, lineHeight: 1.5, fontWeight: 600, color: darkGold }}>
              {profileInsideContent.subtitle}
            </p>
            <ul className="inng" style={{ margin: 0, padding: 0, display: 'grid', gap: '12px 14px' }}>
              {profileInsideItems.map((item, idx) => (
                <li key={item.id} style={{ listStyle: 'none' }}>
                  <HoverCard
                    title={item.title}
                    align={idx % 2 === 1 ? 'right' : 'left'}
                    maxWidth={300}
                    fullWidth
                    trigger={
                      <button
                        type="button"
                        style={{
                          width: '100%',
                          boxSizing: 'border-box',
                          display: 'flex',
                          gap: 11,
                          alignItems: 'center',
                          padding: '12px 14px',
                          borderRadius: 8,
                          border: '1px solid rgba(10,61,55,0.09)',
                          background: 'rgba(255,255,255,0.72)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontFamily: 'inherit',
                          transition: 'background 0.2s ease, border-color 0.2s ease',
                        }}
                      >
                        <span aria-hidden="true" style={{ flex: 'none', color: '#5E817C', display: 'flex', alignItems: 'center' }}>
                          {iconMap[item.id]}
                        </span>
                        <strong style={{ flex: 1, fontSize: 17, lineHeight: 1.28, fontWeight: 600, color: green }}>
                          {item.title}
                        </strong>
                        <Info aria-hidden="true" size={16} weight="duotone" style={{ color: darkGold, flex: 'none', opacity: 0.85 }} />
                      </button>
                    }
                  >
                    <p style={{ margin: 0 }}>{item.description}</p>
                  </HoverCard>
                </li>
              ))}
            </ul>
          </div>

          <figure
            style={{
              margin: 0,
              borderRadius: 8,
              overflow: 'hidden',
              background: '#FBF9F4',
              border: '1px solid rgba(10,61,55,0.1)',
              boxShadow: '0 4px 12px -4px rgba(6,38,34,0.06), 0 20px 40px -18px rgba(6,38,34,0.16)',
            }}
          >
            <div style={{ background: '#FFFFFF', padding: '9px 14px', display: 'flex', gap: 12, alignItems: 'center' }}>
              <span aria-hidden="true" style={{ display: 'flex', gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#E6DEC5' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#E6DEC5' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#E6DEC5' }} />
              </span>
              <span style={{ flex: 1, minWidth: 0, fontSize: 15, lineHeight: 1.3, fontWeight: 600, color: green }}>
                {profileInsideContent.windowTitle}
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
                {profileInsideContent.badge}
              </span>
            </div>
            <ProgressiveImage
              className="dwide"
              alt={profileInsideContent.imageAlt}
              src={profileDesktopImg}
              style={{ width: '100%', height: 'auto', aspectRatio: '1480 / 1226' }}
            />
            <ProgressiveImage
              className="dslim"
              alt={profileInsideContent.imageAlt}
              src={profileMobileImg}
              style={{ width: '100%', height: 'auto', aspectRatio: '780 / 1546' }}
            />
          </figure>
        </div>
      </Reveal>
    </section>
  )
}
