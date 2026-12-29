import { BookOpenText, CheckCircle, LockKey, Medal, Play, SealCheck, Sparkle, Trophy } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, green } from '../../../../shared/theme'
import { IconBadge } from '../../../../shared/ui'
import { achievementsCard, caseStudyCard, knowledgeCard, profileSection, skillsCard, testimonialsCard } from './data'


export default function FindAJobProfileDesktop() {
  return (
    <section id="profile" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <p className="mt-0 mx-0 mb-[12px] text-[#966E1B] text-[17px] leading-[1.4] font-semibold inline-flex items-center gap-[8px]">
            <span aria-hidden="true" className="w-[7px] h-[7px] rounded-full bg-[#E6C258] flex-none" />
            <span>{profileSection.eyebrow}</span>
          </p>
          <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{profileSection.title}</h2>
          <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{profileSection.intro}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="pfv mt-[clamp(26px,2.8cqw,40px)] mx-0 mb-0 p-0 grid gap-[14px]">
            <li
              className="w2 fare-card list-none bg-[#E3EFEC] rounded-[8px] p-[clamp(24px,2.2cqw,32px)] flex flex-col"
            >
              <IconBadge size={40} radius={8} background="#FFFFFF" color={green} className="mb-[14px]">
                <Sparkle size={20} weight="duotone" />
              </IconBadge>
              <h3 className="m-0 text-[#0A3D37] text-[clamp(22px,1.9cqw,26px)] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">{skillsCard.title}</h3>
              <p className="mt-[7px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#17423D] text-pretty">{skillsCard.subtitle}</p>
              <div className="mt-auto pt-[22px]">
                <ul className="m-0 p-0">
                  {skillsCard.items.map((item) => (
                    <li
                      key={item}
                      className="list-none [border-top:1px_solid_rgba(10,61,55,0.09)] py-[9px] px-0 text-[17.5px] leading-[1.35] font-semibold text-[#0A3D37] flex items-center gap-[9px]"
                    >
                      <CheckCircle aria-hidden="true" size={18} weight="duotone" className="text-[#1B766B] flex-none" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>

            <li
              className="w2 fare-card list-none bg-[#FBF3DB] rounded-[8px] p-[clamp(24px,2.2cqw,32px)] flex flex-col"
            >
              <IconBadge size={40} radius={8} background="#FFFFFF" color={darkGold} className="mb-[14px]">
                <Trophy size={20} weight="duotone" />
              </IconBadge>
              <h3 className="m-0 text-[#0A3D37] text-[clamp(22px,1.9cqw,26px)] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">{achievementsCard.title}</h3>
              <p className="mt-[7px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#3B3410] text-pretty">{achievementsCard.subtitle}</p>
              <div className="mt-auto pt-[24px]">
                <p className="m-0 text-[clamp(40px,3.6cqw,48px)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#0A3D37]">
                  {achievementsCard.stat}
                </p>
                <p className="mt-[6px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#3B3410] text-pretty">{achievementsCard.detail}</p>
              </div>
            </li>

            <li
              className="w2 fare-card list-none bg-[#EBF3F0] rounded-[8px] p-[clamp(24px,2.2cqw,32px)] flex flex-col"
            >
              <IconBadge size={40} radius={8} background="#FFFFFF" color={green} className="mb-[14px]">
                <Medal size={20} weight="duotone" />
              </IconBadge>
              <h3 className="m-0 text-[#0A3D37] text-[clamp(22px,1.9cqw,26px)] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">{testimonialsCard.title}</h3>
              <p className="mt-[7px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#3F484A] text-pretty">{testimonialsCard.subtitle}</p>
              <div className="mt-auto pt-[24px]">
                <div className="flex gap-[16px] items-center">
                  <span
                    aria-hidden="true"
                    className="flex-none w-[56px] h-[56px] rounded-full bg-[#F3E3B0] text-[#0A3D37] flex items-center justify-center"
                  >
                    <Play size={22} weight="fill" className="ml-[2px]" />
                  </span>
                  <p className="m-0 text-[19px] leading-[1.45] font-semibold text-[#0A3D37] text-pretty">{testimonialsCard.quote}</p>
                </div>
              </div>
            </li>

            <li
              className="w3 fare-card list-none bg-[#F4F0E5] rounded-[8px] p-[clamp(24px,2.2cqw,32px)] flex flex-col"
            >
              <IconBadge size={40} radius={8} background="#FFFFFF" color={darkGold} className="mb-[14px]">
                <BookOpenText size={20} weight="duotone" />
              </IconBadge>
              <h3 className="m-0 text-[#0A3D37] text-[clamp(22px,1.9cqw,26px)] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">{caseStudyCard.title}</h3>
              <p className="mt-[7px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#3F484A] text-pretty">{caseStudyCard.subtitle}</p>
              <div className="mt-auto pt-[22px]">
                <p className="m-0 text-[19.5px] leading-[1.48] font-semibold text-[#0A3D37] text-pretty">{caseStudyCard.quote}</p>
              </div>
            </li>

            <li
              className="w3 fare-card list-none bg-[#EEF5F2] rounded-[8px] p-[clamp(24px,2.2cqw,32px)] flex flex-col"
            >
              <IconBadge size={40} radius={8} background="#FFFFFF" color={green} className="mb-[14px]">
                <SealCheck size={20} weight="duotone" />
              </IconBadge>
              <h3 className="m-0 text-[#0A3D37] text-[clamp(22px,1.9cqw,26px)] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">{knowledgeCard.title}</h3>
              <p className="mt-[7px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#17423D] text-pretty">{knowledgeCard.subtitle}</p>
              <div className="mt-auto pt-[22px]">
                {knowledgeCard.scores.map(([label, score]) => (
                  <p
                    key={label}
                    className="m-0 py-[10px] px-0 [border-top:1px_solid_rgba(10,61,55,0.09)] flex justify-between gap-[16px] text-[17.5px] leading-[1.4] font-semibold text-[#0A3D37]"
                  >
                    <span>{label}</span>
                    <strong className="font-semibold text-[#966E1B]">{score}</strong>
                  </p>
                ))}
              </div>
            </li>
          </ul>

          <p className="mt-[14px] mx-0 mb-0 text-[15px] leading-[1.5] text-[#3F484A]">{profileSection.note}</p>

          <div className="mt-[22px] flex gap-[14px] items-start">
            <IconBadge size={38} radius={8} background="#FBF3DB" color={darkGold}>
              <LockKey size={19} weight="duotone" />
            </IconBadge>
            <p className="mt-[2px] mx-0 mb-0 text-[17.5px] leading-[1.55] text-[#3F484A]">
              <strong className="font-semibold text-[#0A3D37]">{profileSection.privacyBold}</strong>
              {profileSection.privacyText}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
