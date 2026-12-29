import { Award, Building2, HeartHandshake, PhoneCall, ShieldCheck, Star, TrendingUp, Video } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green, grey, ring, sectionStyle, tight, wrap } from '../../../../shared/theme'
import profileDesktopImg from '../../../../assets/images/hire-an-employee/pd.jpg'
import profileMobileImg from '../../../../assets/images/hire-an-employee/pm.jpg'
import { profileInsideContent, profileInsideItems, type ProfileInsideIconId } from './data'

const iconMap: Record<ProfileInsideIconId, ReactNode> = {
  identity: <ShieldCheck size={23} strokeWidth={1.7} />,
  homes: <Building2 size={23} strokeWidth={1.7} />,
  skills: <Award size={23} strokeWidth={1.7} />,
  scores: <PhoneCall size={23} strokeWidth={1.7} />,
  sales: <TrendingUp size={23} strokeWidth={1.7} />,
  wins: <Star size={23} strokeWidth={1.7} />,
  advocacy: <HeartHandshake size={23} strokeWidth={1.7} />,
  videos: <Video size={23} strokeWidth={1.7} />,
}

export default function HireEmployeeProfileInsideDesktop() {
  return (
    <section style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <Reveal>
        <div
          className="dirg"
          style={{
            ...wrap,
            background: '#F5F1E6',
            borderRadius: 16,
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
            <p style={{ margin: '14px 0 26px', fontSize: 19, lineHeight: 1.5, fontWeight: 600, color: darkGold }}>
              {profileInsideContent.subtitle}
            </p>
            <ul className="inng" style={{ margin: 0, padding: 0, display: 'grid', gap: '20px 22px' }}>
              {profileInsideItems.map((item) => (
                <li key={item.id} style={{ listStyle: 'none', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span aria-hidden="true" style={{ flex: 'none', color: '#5E817C', display: 'block' }}>
                    {iconMap[item.id]}
                  </span>
                  <span>
                    <strong style={{ display: 'block', fontSize: 18, lineHeight: 1.3, fontWeight: 600, color: green }}>{item.title}</strong>
                    <span style={{ display: 'block', marginTop: 2, fontSize: 16, lineHeight: 1.4, color: grey }}>{item.description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <figure
            style={{
              margin: 0,
              borderRadius: 14,
              overflow: 'hidden',
              background: '#FBFAF6',
              boxShadow: ring(0.1),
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
                  background: '#F6F2E9',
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
            <img
              className="dwide"
              alt={profileInsideContent.imageAlt}
              src={profileDesktopImg}
              loading="lazy"
              style={{ width: '100%', height: 'auto', aspectRatio: '1480 / 1226' }}
            />
            <img
              className="dslim"
              alt={profileInsideContent.imageAlt}
              src={profileMobileImg}
              loading="lazy"
              style={{ width: '100%', height: 'auto', aspectRatio: '780 / 1546' }}
            />
          </figure>
        </div>
      </Reveal>
    </section>
  )
}
