import { Check } from '@phosphor-icons/react'
import { Reveal } from '../../../shared/motion'
import { ProgressiveImage } from '../../../shared/ProgressiveMedia'
import ddImage from '../../../assets/images/trainers/dd.jpg'
import dpImage from '../../../assets/images/trainers/dp.jpg'
import { directoryContent } from './data'

export default function TrainersDirectoryDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <Reveal>
        <div
          className="dirg max-w-[1296px] my-0 mx-auto box-border bg-[#EBF3F0] rounded-[8px] py-[clamp(30px,3.4cqw,52px)] px-[clamp(20px,4cqw,56px)] grid gap-y-[30px] gap-x-[56px] items-center"
        >
          <div>
            <p className="mt-0 mx-0 mb-[8px] text-[17px] leading-[1.4] font-semibold text-[#966E1B]">
              {directoryContent.eyebrow}
            </p>
            <h2
              className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
            >
              {directoryContent.title}
            </h2>
            <p className="mt-[14px] mx-0 mb-[22px] text-[19px] leading-[1.55] text-[#3F484A] text-pretty">
              {directoryContent.intro}
            </p>
            <ul className="m-0 p-0 grid gap-[12px]">
              {directoryContent.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="list-none flex gap-[11px] items-start text-[18px] leading-[1.45] font-semibold text-[#0A3D37]"
                >
                  <span className="pt-[3px]">
                    <Check aria-hidden="true" size={19} weight="bold" className="text-[#B8912F] block" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure
            className="dgrab m-0 rounded-[8px] overflow-hidden bg-[#FBF9F4]"
          >
            <div
              className="bg-[#FFFFFF] [border-bottom:1px_solid_#E6DEC5] py-[9px] px-[14px] flex gap-[12px] items-center"
            >
              <span aria-hidden="true" className="ddots flex gap-[6px]">
                <span className="w-[10px] h-[10px] rounded-full bg-[#E6DEC5]" />
                <span className="w-[10px] h-[10px] rounded-full bg-[#E6DEC5]" />
                <span className="w-[10px] h-[10px] rounded-full bg-[#E6DEC5]" />
              </span>
              <span className="flex-1 min-w-0 text-[15px] leading-[1.3] font-semibold text-[#0A3D37]">
                {directoryContent.windowTitle}
              </span>
              <span
                className="rounded-full bg-[#F4F0E5] text-[#0A3D37] text-[15px] leading-[1.3] font-semibold py-[4px] px-[11px]"
              >
                {directoryContent.badge}
              </span>
            </div>
            <ProgressiveImage
              className="dwide w-full h-auto aspect-[1240_/_1020]"
              alt={directoryContent.imageAlt}
              src={ddImage}
            />
            <ProgressiveImage
              className="dslim w-full h-auto aspect-[752_/_966]"
              alt={directoryContent.imageAlt}
              src={dpImage}
            />
          </figure>
        </div>
      </Reveal>
    </section>
  )
}
