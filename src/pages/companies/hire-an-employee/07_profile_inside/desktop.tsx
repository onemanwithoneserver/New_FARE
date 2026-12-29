import { Buildings, Heartbeat, Info, Medal, PhoneCall, ShieldCheck, Star, TrendUp, VideoCamera } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { HoverCard } from '../../../../shared/DisclosureUI'
import { Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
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
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <Reveal>
        <div
          className="dirg max-w-[1296px] my-0 mx-auto box-border bg-[#F4F0E5] rounded-[8px] py-[clamp(28px,3.2cqw,48px)] px-[clamp(18px,3.4cqw,48px)] grid gap-y-[30px] gap-x-[50px] items-center"
        >
          <div>
            <h2
              className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
            >
              {profileInsideContent.title}
            </h2>
            <p className="mt-[14px] mx-0 mb-[24px] text-[19px] leading-[1.5] font-semibold text-[#966E1B]">
              {profileInsideContent.subtitle}
            </p>
            <ul className="inng m-0 p-0 grid gap-y-[12px] gap-x-[14px]">
              {profileInsideItems.map((item, idx) => (
                <li key={item.id} className="list-none">
                  <HoverCard
                    title={item.title}
                    align={idx % 2 === 1 ? 'right' : 'left'}
                    maxWidth={300}
                    fullWidth
                    trigger={
                      <button
                        type="button"
                        className="w-full box-border flex gap-[11px] items-center py-[12px] px-[14px] rounded-[8px] [border:1px_solid_rgba(10,61,55,0.09)] bg-[rgba(255,255,255,0.72)] cursor-pointer text-left [font-family:inherit] [transition:background_0.2s_ease,border-color_0.2s_ease]"
                      >
                        <span aria-hidden="true" className="flex-none text-[#5E817C] flex items-center">
                          {iconMap[item.id]}
                        </span>
                        <strong className="flex-1 text-[17px] leading-[1.28] font-semibold text-[#0A3D37]">
                          {item.title}
                        </strong>
                        <Info aria-hidden="true" size={16} weight="duotone" className="text-[#966E1B] flex-none opacity-[0.85]" />
                      </button>
                    }
                  >
                    <p className="m-0">{item.description}</p>
                  </HoverCard>
                </li>
              ))}
            </ul>
          </div>

          <figure
            className="m-0 rounded-[8px] overflow-hidden bg-[#FBF9F4] [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_4px_12px_-4px_rgba(6,38,34,0.06),0_20px_40px_-18px_rgba(6,38,34,0.16)]"
          >
            <div className="bg-[#FFFFFF] py-[9px] px-[14px] flex gap-[12px] items-center">
              <span aria-hidden="true" className="flex gap-[6px]">
                <span className="w-[10px] h-[10px] rounded-full bg-[#E6DEC5]" />
                <span className="w-[10px] h-[10px] rounded-full bg-[#E6DEC5]" />
                <span className="w-[10px] h-[10px] rounded-full bg-[#E6DEC5]" />
              </span>
              <span className="flex-1 min-w-0 text-[15px] leading-[1.3] font-semibold text-[#0A3D37]">
                {profileInsideContent.windowTitle}
              </span>
              <span
                className="rounded-full bg-[#F4F0E5] text-[#0A3D37] text-[15px] leading-[1.3] font-semibold py-[4px] px-[11px]"
              >
                {profileInsideContent.badge}
              </span>
            </div>
            <ProgressiveImage
              className="dwide w-full h-auto aspect-[1480_/_1226]"
              alt={profileInsideContent.imageAlt}
              src={profileDesktopImg}
            />
            <ProgressiveImage
              className="dslim w-full h-auto aspect-[780_/_1546]"
              alt={profileInsideContent.imageAlt}
              src={profileMobileImg}
            />
          </figure>
        </div>
      </Reveal>
    </section>
  )
}
