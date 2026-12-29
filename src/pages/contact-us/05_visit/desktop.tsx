import { MapPin } from '@phosphor-icons/react'
import { BorderBeam, SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold, green, h2, lead, sageMist, sectionStyle, wrap } from '../../../shared/theme'
import { Button, IconBadge } from '../../../shared/ui'
import { visit } from './data'

const mapEmbedSrc =
  'https://maps.google.com/maps?q=Mercado%20Building%2C%20Vijetha%20Supermarket%2C%20Gundlapochampally%2C%20Hyderabad%20500100&t=&z=15&ie=UTF8&iwloc=&output=embed'

export default function ContactVisitDesktop() {
  return (
    <section style={{ ...sectionStyle, paddingBottom: 'clamp(56px, 5.6cqw, 82px)' }}>
      <div style={wrap}>
        <Reveal>
          <SpotlightCard
            className="cof"
            spotlightColor="rgba(27,118,107,0.12)"
            style={{
              background: sageMist,
              borderRadius: 8,
              overflow: 'hidden',
              display: 'grid',
              alignItems: 'stretch',
            }}
          >
            <BorderBeam duration={12} borderRadius={8} />
            <div className="cot" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <IconBadge size={44} radius={8} background="#FFFFFF" color={darkGold} style={{ marginBottom: 16 }}>
                <MapPin size={22} weight="duotone" />
              </IconBadge>
              <h2 style={h2}>{visit.title}</h2>
              <p style={lead}>{visit.address}</p>
              <div style={{ marginTop: 26 }}>
                <Button href={visit.ctaHref} external>
                  {visit.ctaLabel}
                </Button>
              </div>
            </div>
            <div
              className="cmp"
              style={{
                minWidth: 0,
                minHeight: 360,
                position: 'relative',
                background: '#DFECE7',
                borderLeft: '1px solid rgba(10,61,55,0.1)',
              }}
            >
              <iframe
                title="FARE Hyderabad office map"
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  minHeight: 360,
                  border: 0,
                }}
              />
              <a
                href={visit.ctaHref}
                target="_blank"
                rel="noopener"
                style={{
                  position: 'absolute',
                  right: 12,
                  bottom: 12,
                  zIndex: 2,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.95)',
                  border: '1px solid rgba(10,61,55,0.14)',
                  color: green,
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                  boxShadow: '0 6px 16px -8px rgba(6,38,34,0.28)',
                }}
              >
                <MapPin size={15} weight="duotone" style={{ color: darkGold }} />
                <span>Gundlapochampally, Hyderabad</span>
              </a>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}
