import { ChatTeardropText } from '@phosphor-icons/react'
import { useState } from 'react'
import { SpotlightCard } from '../../../shared/AnimatedUI'
import { ContextDialog, InfoPopover, InfoTooltip } from '../../../shared/DisclosureUI'
import { Reveal } from '../../../shared/motion'
import { PillarIconChip, PillarsHeaderBridge, type PillarKind } from '../../../shared/PillarIllustrations'
import { ArrowIcon, LineList } from '../../../shared/ui'
import { YoutubeShortPlayer } from '../../../shared/YoutubeVideoShowcase'
import { banner, note, pillars, title } from './data'

const sampleLabels = ['Your mentor asks', 'Call review', 'One problem, in depth']
const pillarShorts = [
  { title: '1:1 mentor breakdown on deal slip-ups', subtitle: 'Real mentor coaching clip', durationSeconds: 46, likesLabel: '2.1K', commentsLabel: '92' },
  { title: 'WhatsApp follow-up fix in under 60 sec', subtitle: 'Live call review drill', durationSeconds: 52, likesLabel: '1.8K', commentsLabel: '74' },
  { title: 'Why results stall without morning follow-up', subtitle: 'Pattern, reason & daily fix', durationSeconds: 44, likesLabel: '2.5K', commentsLabel: '118' },
]

export default function PillarsDesktop() {
  const [openSampleIndex, setOpenSampleIndex] = useState<number | null>(null)
  const activePillar = openSampleIndex !== null ? pillars[openSampleIndex] : null

  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-y-[12px] gap-x-[24px]">
            <div className="">
              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{title}</h2>
              <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{banner}</p>
            </div>
            <InfoTooltip content="Open any pillar's sample card below to preview a real FARE scenario.">
              <span
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-[#3F484A] py-[5px] px-[11px] rounded-full bg-[#F4F0E5] cursor-pointer"
              >
                <ChatTeardropText size={15} weight="duotone" className="text-[#966E1B]" />
                <span>{note}</span>
              </span>
            </InfoTooltip>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-[clamp(28px,2.8cqw,42px)]">
            <div
              className="w-fit max-w-full my-0 mx-auto relative z-[2] mb-[-1px] bg-[#FBF3D9] [border:1px_solid_rgba(150,110,27,0.22)] border-b-0 rounded-t-[8px] rounded-b-none py-[9px] px-[18px]"
            >
              <PillarsHeaderBridge />
            </div>
            <div
              className="relative z-[1] [background:linear-gradient(180deg,#FBF3D9_0%,#FAF6EC_48px,#FAF6EC_100%)] [border:1px_solid_rgba(150,110,27,0.22)] rounded-[8px] p-[12px]"
            >
              <ul className="zp3 m-0 p-0 grid">
                {pillars.map((pillar, i) => {
                  const shortMeta = pillarShorts[i] ?? pillarShorts[0]
                  return (
                    <li key={pillar.title} className="list-none flex">
                      <SpotlightCard
                        className="zpl flex-1 rounded-[8px] overflow-hidden flex flex-col"
                        spotlightColor={i === 1 ? 'rgba(27, 118, 107, 0.14)' : 'rgba(230, 194, 88, 0.18)'}
                        style={{ background: pillar.background }}
                      >
                        <div className="pt-[22px] px-[24px] pb-[20px] flex-1">
                          <div className="mb-[18px]">
                            <YoutubeShortPlayer
                              title={shortMeta.title}
                              subtitle={shortMeta.subtitle}
                              durationSeconds={shortMeta.durationSeconds}
                              likesLabel={shortMeta.likesLabel}
                              commentsLabel={shortMeta.commentsLabel}
                              aspectClassName="aspect-[5/4]"
                            />
                          </div>
                          <div className="flex items-center justify-between gap-[10px] flex-wrap">
                            <div className="flex items-center gap-[10px]">
                              <PillarIconChip index={i as PillarKind} />
                              <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(24px,2cqw,29px)] leading-[1.18]">{pillar.title}</h3>
                            </div>
                            <InfoPopover label={`${pillar.items.length} areas`} title={`${pillar.title} · Areas covered`}>
                              <LineList className="z2" items={pillar.items} alpha={pillar.itemAlpha} />
                            </InfoPopover>
                          </div>
                          <p className="mt-[8px] mx-0 mb-0 text-[18.5px] leading-[1.38] font-semibold" style={{ color: pillar.taglineColor }}>{pillar.tagline}</p>
                          <p className="text-[17.5px] leading-[1.58] text-[#3F484A] text-pretty mt-[10px] mx-0 mb-0" style={{ color: pillar.textColor }}>{pillar.description}</p>
                        </div>
                        <div
                          className="my-0 mx-[24px] rounded-t-[8px] rounded-b-none overflow-hidden bg-[#FFFFFF] [border:1px_solid_rgba(10,61,55,0.09)] border-b-0 shadow-[0_8px_20px_-16px_rgba(6,38,34,0.14)]"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenSampleIndex(i)}
                            className="w-full box-border border-0 m-0 bg-transparent py-[15px] px-[18px] flex items-center justify-between gap-[12px] cursor-pointer text-left [font-family:inherit]"
                          >
                            <span>
                              <span className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#966E1B]">
                                {note}
                              </span>
                              <span className="block mt-[2px] text-[16.5px] font-semibold text-[#0A3D37]">
                                {sampleLabels[i] ?? pillar.title}
                              </span>
                            </span>
                            <span
                              className="inline-flex items-center gap-[5px] py-[6px] px-[12px] rounded-full bg-[#F4F0E5] text-[#0A3D37] text-[13.5px] font-semibold flex-none"
                            >
                              <span>Preview</span>
                              <ArrowIcon size={14} />
                            </span>
                          </button>
                        </div>
                      </SpotlightCard>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <ContextDialog
        open={activePillar !== null}
        onClose={() => setOpenSampleIndex(null)}
        eyebrow={activePillar ? `${activePillar.title} · ${note}` : undefined}
        title={activePillar ? activePillar.tagline : ''}
        footerNote={note}
      >
        {activePillar?.sample}
      </ContextDialog>
    </section>
  )
}
