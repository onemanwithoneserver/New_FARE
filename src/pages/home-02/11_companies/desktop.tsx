import { CheckCircle } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { CompanyLinkBadge, CompanyOfferIconChip } from '../../../shared/CompanyOfferIllustrations'
import { Reveal } from '../../../shared/motion'
import { SmartLink } from '../../../shared/SmartLink'
import { green } from '../../../shared/theme'
import { ArrowIcon, Button } from '../../../shared/ui'
import { YoutubeLongPlayer } from '../../../shared/YoutubeVideoShowcase'
import { closing, intro, offers, title } from './data'

const companyVideos = [
  {
    title: 'How FARE helps Real Estate companies hire verified talent',
    chapter: 'Team Expansion',
    subtitle: 'Verified skills & ready candidates',
    durationSeconds: 390,
    highlights: ['Role practice', 'Assessed candidates', 'Faster onboarding'],
  },
  {
    title: 'How FARE improves closing rates across sales teams',
    chapter: 'Team Performance',
    subtitle: 'Call reviews & sales planner',
    durationSeconds: 465,
    highlights: ['Pitch consistency', 'Call audits', 'Fix team gaps'],
  },
]

export default function CompaniesDesktop() {
  const [activePoint, setActivePoint] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActivePoint((prev) => (prev + 1) % 3)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{title}</h2>
          <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{intro}</p>
        </Reveal>

        <div className="zrl grid mt-[clamp(28px,2.8cqw,40px)] items-stretch">
          {offers.map((offer, idx) => {
            const isRight = idx === 1
            const videoMeta = companyVideos[idx] ?? companyVideos[0]
            return (
              <Reveal key={offer.title} delay={idx * 0.06} className="flex">
                <SpotlightCard
                  className={`fare-card flex-1 bg-[#FFFFFF] text-[#0A3D37] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.1)] overflow-hidden flex flex-col ${(idx === 0) ? "[border-top:3px_solid_#E6C258]" : "[border-top:3px_solid_#1B766B]"}`}
                  spotlightColor={idx === 0 ? 'rgba(230,194,88,0.16)' : 'rgba(27,118,107,0.14)'}
                >
                  <div className="py-[clamp(22px,2.8cqw,34px)] px-[clamp(20px,2.8cqw,34px)] flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-[10px] mb-[16px]">
                      <div className="flex items-center gap-[10px]">
                        <CompanyOfferIconChip index={idx} />
                        <p className={`m-0 text-[16.5px] leading-[1.35] font-semibold ${(idx === 0) ? "text-[#966E1B]" : "text-[#0A3D37]"}`}>
                          {offer.label}
                        </p>
                      </div>
                      <span
                        className={`text-[13px] font-bold tabular-nums opacity-[0.72] ${(idx === 0) ? "text-[#966E1B]" : "text-[#0A3D37]"}`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="mb-[20px]">
                      <YoutubeLongPlayer
                        title={videoMeta.title}
                        chapter={videoMeta.chapter}
                        subtitle={videoMeta.subtitle}
                        durationSeconds={videoMeta.durationSeconds}
                        highlights={videoMeta.highlights}
                      />
                    </div>

                    <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(24px,2cqw,29px)] leading-[1.18]">{offer.title}</h3>
                    <p className="text-[17.5px] leading-[1.58] text-[#3F484A] text-pretty mt-[8px] mx-0 mb-0" style={{ color: offer.textColor }}>{offer.text}</p>

                    <ul className="mt-[20px] mx-0 mb-0 p-0">
                      {offer.links.map((link) => (
                        <li key={link.label} className="list-none [border-top:1px_solid_rgba(10,61,55,0.12)] py-[14px] px-0">
                          <SmartLink
                            href={link.href}
                            className="co-link flex items-center justify-between gap-[14px] text-[#0A3D37] no-underline"
                          >
                            <span className="flex items-start gap-[12px] min-w-0">
                              <CompanyLinkBadge label={link.label} />
                              <span className="min-w-0">
                                <strong className="co-link-title block text-[18.5px] leading-[1.28] font-semibold tracking-[-0.018em] text-[#0A3D37]">
                                  {link.label}
                                </strong>
                                <span className="block mt-[3px] text-[15.5px] leading-[1.4]" style={{ color: offer.textColor }}>
                                  {link.text}
                                </span>
                              </span>
                            </span>
                            <ArrowIcon size={16} />
                          </SmartLink>
                        </li>
                      ))}
                    </ul>

                    {isRight && offer.points.length > 0 && (
                      <ul className="mt-[6px] mx-0 mb-0 pt-[12px] px-0 pb-0 [border-top:1px_solid_rgba(10,61,55,0.12)] grid gap-[10px]">
                        {offer.points.map((point, pIdx) => {
                          const active = activePoint === pIdx
                          return (
                            <li
                              key={point}
                              onMouseEnter={() => setActivePoint(pIdx)}
                              className="list-none py-[6px] px-0 text-[16px] leading-[1.4] font-semibold flex items-center gap-[10px] [transition:color_0.25s_ease]"
                              style={{ color: active ? green : offer.textColor }}
                            >
                              <CheckCircle
                                aria-hidden="true"
                                size={18}
                                weight="duotone"
                                className={`flex-none ${(active) ? "text-[#966E1B]" : "text-[#1B766B]"}`}
                              />
                              <span>{point}</span>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div
            className="mt-[28px] pt-[22px] [border-top:1px_solid_rgba(10,61,55,0.1)] flex flex-wrap gap-y-[14px] gap-x-[28px] items-center justify-between"
          >
            <p className="m-0 text-[clamp(22px,2cqw,28px)] leading-[1.22] font-semibold tracking-[-0.018em] text-[#0A3D37]">
              {closing.text}
            </p>
            <div className="flex flex-wrap gap-y-[10px] gap-x-[24px] items-center">
              <Button href={closing.call.href} external>
                {closing.call.label}
              </Button>
              <SmartLink
                href={closing.path.href}
                className="fare-link inline-flex items-center gap-[8px] min-h-[44px] text-[#0A3D37] text-[18px] leading-[1.35] font-semibold underline-offset-[5px] decoration-[1.75px]"
              >
                <span>{closing.path.label}</span>
                <ArrowIcon size={16} />
              </SmartLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
