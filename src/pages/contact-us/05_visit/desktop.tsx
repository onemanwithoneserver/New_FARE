import { MapPin } from '@phosphor-icons/react'
import { BorderBeam, SpotlightCard } from '../../../shared/AnimatedUI'
import { Reveal } from '../../../shared/motion'
import { darkGold } from '../../../shared/theme'
import { Button, IconBadge } from '../../../shared/ui'
import { visit } from './data'

const mapEmbedSrc =
  'https://maps.google.com/maps?q=Mercado%20Building%2C%20Vijetha%20Supermarket%2C%20Gundlapochampally%2C%20Hyderabad%20500100&t=&z=15&ie=UTF8&iwloc=&output=embed'

export default function ContactVisitDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pb-[clamp(56px,5.6cqw,82px)]">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <SpotlightCard
            className="cof bg-[#EBF3F0] rounded-[8px] overflow-hidden grid items-stretch"
            spotlightColor="rgba(27,118,107,0.12)"
          >
            <BorderBeam duration={12} borderRadius={8} />
            <div className="cot flex flex-col justify-center">
              <IconBadge size={44} radius={8} background="#FFFFFF" color={darkGold} className="mb-[16px]">
                <MapPin size={22} weight="duotone" />
              </IconBadge>
              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{visit.title}</h2>
              <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{visit.address}</p>
              <div className="mt-[26px]">
                <Button href={visit.ctaHref} external>
                  {visit.ctaLabel}
                </Button>
              </div>
            </div>
            <div
              className="cmp min-w-0 min-h-[360px] relative bg-[#DFECE7] [border-left:1px_solid_rgba(10,61,55,0.1)]"
            >
              <iframe
                title="FARE Hyderabad office map"
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full h-full min-h-[360px] border-0"
              />
              <a
                href={visit.ctaHref}
                target="_blank"
                rel="noopener"
                className="absolute right-[12px] bottom-[12px] z-[2] inline-flex items-center gap-[6px] py-[6px] px-[12px] rounded-full bg-[rgba(255,255,255,0.95)] [border:1px_solid_rgba(10,61,55,0.14)] text-[#0A3D37] text-[13.5px] font-semibold no-underline shadow-[0_6px_16px_-8px_rgba(6,38,34,0.28)]"
              >
                <MapPin size={15} weight="duotone" className="text-[#966E1B]" />
                <span>Gundlapochampally, Hyderabad</span>
              </a>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}
