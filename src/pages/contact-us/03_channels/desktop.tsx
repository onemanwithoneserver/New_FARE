import { EnvelopeSimple, PhoneCall, WhatsappLogo } from '@phosphor-icons/react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold } from '../../../shared/theme'
import { IconBadge } from '../../../shared/ui'
import { channels } from './data'

const iconMap = {
  phone: PhoneCall,
  whatsapp: WhatsappLogo,
  email: EnvelopeSimple,
}

export default function ContactChannelsDesktop() {
  return (
    <section className="pt-[clamp(28px,3cqw,40px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <ul className="cg3 m-0 p-0 grid">
            {channels.map((item) => {
              const ChannelIcon = iconMap[item.kind]
              return (
                <li key={item.title} className="list-none flex">
                  <SpotlightCard
                    spotlightColor="rgba(230,194,88,0.16)"
                    className="flex-1 rounded-[8px] flex"
                  >
                    <a
                      className="cct flex-1 flex gap-[16px] items-center h-full box-border no-underline bg-[#FFFFFF] text-[#0A3D37] rounded-[8px] py-[22px] px-[clamp(20px,2cqw,28px)]"
                      href={item.href}
                      {...(item.external && { target: '_blank', rel: 'noopener' })}
                    >
                      <IconBadge size={48} radius={8} background="#FBF3DB" color={darkGold}>
                        <ChannelIcon size={23} weight="duotone" />
                      </IconBadge>
                      <span>
                        <strong className="block text-[22px] leading-[1.22] font-semibold tracking-[-0.018em]">{item.title}</strong>
                        <span className="block mt-[4px] text-[17.5px] leading-[1.4] text-[#3F484A]">{item.value}</span>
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
