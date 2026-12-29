import { MapPin } from 'lucide-react'
import { Reveal } from '../../../shared/motion'
import { darkGold, h2, lead, ring, sectionStyle, wrap } from '../../../shared/theme'
import { Button, IconBadge } from '../../../shared/ui'
import { visit } from './data'

export default function ContactVisitDesktop() {
  return (
    <section style={{ ...sectionStyle, paddingBottom: 'clamp(56px, 5.6cqw, 82px)' }}>
      <div style={wrap}>
        <Reveal>
          <div
            className="cof"
            style={{
              background: '#F0F5F2',
              borderRadius: 20,
              overflow: 'hidden',
              display: 'grid',
              alignItems: 'center',
              boxShadow: ring(0.1),
            }}
          >
            <div className="cot">
              <IconBadge size={40} radius={11} background="#FFFFFF" color={darkGold} borderColor="rgba(11,59,54,0.1)" style={{ marginBottom: 16 }}>
                <MapPin size={19} strokeWidth={1.9} />
              </IconBadge>
              <h2 style={h2}>{visit.title}</h2>
              <p style={lead}>{visit.address}</p>
              <div style={{ marginTop: 26 }}>
                <Button href={visit.ctaHref} external>
                  {visit.ctaLabel}
                </Button>
              </div>
            </div>
            <div className="cmp" style={{ minWidth: 0 }}>
              <svg aria-hidden="true" viewBox="0 0 560 400" style={{ display: 'block', width: '100%', height: 'auto', fontFamily: 'Figtree, sans-serif' }}>
                <g stroke="#5BB7AD" strokeOpacity=".22">
                  <path d="M90 0V400" />
                  <path d="M210 0V400" />
                  <path d="M350 0V400" />
                  <path d="M470 0V400" />
                  <path d="M0 90H560" />
                  <path d="M0 180H560" />
                  <path d="M0 280H560" />
                  <path d="M0 350H560" />
                </g>
                <g fill="none" stroke="#0B3B36" strokeOpacity=".16" strokeLinecap="round">
                  <path d="M-10 330C90 280 150 300 240 262S340 130 570 90" strokeWidth="17" />
                  <path d="M110 -10C200 90 232 200 226 410" strokeWidth="11" />
                </g>
                <g fill="none" stroke="#B8912F" strokeDasharray="5 8">
                  <circle cx="318" cy="200" r="66" strokeOpacity=".9" fill="#B8912F" fillOpacity=".09" />
                  <circle cx="318" cy="200" r="118" strokeOpacity=".6" />
                  <circle cx="318" cy="200" r="172" strokeOpacity=".34" />
                </g>
                <path d="M318 236c-24-30-34-46-34-62a34 34 0 0 1 68 0c0 16-10 32-34 62z" fill="#B8912F" />
                <circle cx="318" cy="174" r="12" fill="#FFFFFF" />
                <g fill="#0B3B36">
                  <circle cx="404" cy="124" r="9" />
                  <circle cx="214" cy="262" r="9" />
                  <circle cx="456" cy="304" r="9" />
                </g>
              </svg>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
