import { EnvelopeSimple, PhoneCall, WhatsappLogo } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold, green, grey, tight, wrap } from '../../../shared/theme'
import { IconBadge } from '../../../shared/ui'
import { channels } from './data'

const iconMap = {
  phone: PhoneCall,
  whatsapp: WhatsappLogo,
  email: EnvelopeSimple,
}

export default function ContactChannelsDesktop() {
  return (
    <section style={{ padding: 'clamp(28px, 3cqw, 40px) clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <Reveal>
          <ul className="cg3" style={{ margin: 0, padding: 0, display: 'grid' }}>
            {channels.map((item) => {
              const ChannelIcon = iconMap[item.kind]
              return (
                <li key={item.title} style={{ listStyle: 'none', display: 'flex' }}>
                  <SpotlightCard
                    spotlightColor="rgba(230,194,88,0.16)"
                    style={{ flex: 1, borderRadius: 8, display: 'flex' }}
                  >
                    <a
                      className="cct"
                      href={item.href}
                      {...(item.external && { target: '_blank', rel: 'noopener' })}
                      style={{
                        flex: 1,
                        display: 'flex',
                        gap: 16,
                        alignItems: 'center',
                        height: '100%',
                        boxSizing: 'border-box',
                        textDecoration: 'none',
                        background: '#FFFFFF',
                        color: green,
                        borderRadius: 8,
                        padding: '22px clamp(20px, 2cqw, 28px)',
                        boxShadow: '0 14px 32px -20px rgba(6,38,34,0.14)',
                      }}
                    >
                      <IconBadge size={48} radius={8} background="#FBF3DB" color={darkGold}>
                        <ChannelIcon size={23} weight="duotone" />
                      </IconBadge>
                      <span>
                        <strong style={{ display: 'block', fontSize: 22, lineHeight: 1.22, fontWeight: 600, letterSpacing: tight }}>{item.title}</strong>
                        <span style={{ display: 'block', marginTop: 4, fontSize: 17.5, lineHeight: 1.4, color: grey }}>{item.value}</span>
                      </span>
                    </a>
                  </SpotlightCard>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
