import { Reveal } from '../../../../shared/motion'
import { SmartLink } from '../../../../shared/SmartLink'
import { ArrowIcon, Button } from '../../../../shared/ui'
import { book, nextNav } from './data'

export default function FindAJobBookDesktop() {
  return (
    <>
      <section id="book" className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pb-[clamp(52px,5.2cqw,76px)]">
        <div className="max-w-[1296px] my-0 mx-auto box-border">
          <Reveal>
            <div
              className="pst bg-[#FBF3DB] rounded-[8px] flex gap-y-[24px] gap-x-[40px] items-center justify-between [border-left:4px_solid_#E6C258]"
            >
              <div>
                <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{book.title}</h2>
                <p className="mt-[10px] mx-0 mb-0 text-[19.5px] leading-[1.55] text-[#3B3410] text-pretty">{book.text}</p>
              </div>
              <div className="tb2 flex-none">
                <Button href={book.action.href}>{book.action.label}</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <nav className="nxt pt-0 px-[clamp(20px,3.4cqw,48px)] pb-[clamp(40px,4cqw,56px)]" aria-label="Next">
        <div
          className="max-w-[1296px] my-0 mx-auto box-border [border-top:1px_solid_rgba(11,59,54,0.18)] pt-[22px] flex flex-wrap gap-y-[4px] gap-x-[14px] items-center"
        >
          <span className="text-[18px] leading-[1.5] text-[#3F484A]">{nextNav.prompt}</span>
          <SmartLink
            href={nextNav.href}
            className="fare-link inline-flex gap-[8px] items-center min-h-[44px] text-[18px] leading-[1.4] font-semibold text-[#966E1B] underline-offset-[5px]"
          >
            <span>{nextNav.label}</span>
            <ArrowIcon size={17} />
          </SmartLink>
        </div>
      </nav>
    </>
  )
}
