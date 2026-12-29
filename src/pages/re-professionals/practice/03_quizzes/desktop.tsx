import { CardArt } from '../../../../shared/cardArt'
import { Reveal } from '../../../../shared/motion'
import { ArrowIcon } from '../../../../shared/ui'
import { quizzes, quizzesCopy } from './data'

export default function PracticeQuizzesDesktop() {
  return (
    <section id="quizzes" className="pt-[clamp(36px,3.8cqw,56px)] px-[clamp(20px,3.4cqw,48px)] pb-0 scroll-mt-[12px]">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <div className="jhd grid items-end">
            <div>
              <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{quizzesCopy.title}</h2>
              <p className="mt-[12px] mx-0 mb-0 text-[clamp(18px,1.45cqw,20px)] leading-[1.56] text-[#3F484A] text-pretty">{quizzesCopy.intro}</p>
            </div>
          </div>
        </Reveal>
        <ul className="fg a mt-[clamp(22px,2.4cqw,32px)] mx-0 mb-0 p-0 grid">
          {quizzes.map((quiz) => (
            <li
              key={quiz.title}
              className={`${quiz.featured ? 'fc f2 fare-card' : 'fc fare-card'} list-none bg-[#FFFFFF] rounded-[8px] overflow-hidden`}
            >
              <div className="fca relative overflow-hidden">
                <CardArt kind={quiz.art} />
              </div>
              <div className="fcb flex flex-col">
                <h3 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-balance text-[clamp(20px,1.65cqw,23px)] leading-[1.22]">{quiz.title}</h3>
                <p className="mt-[6px] mx-0 mb-0 text-[16.5px] leading-[1.55] text-[#3F484A] text-pretty">{quiz.description}</p>
                <div className="mt-[14px] mx-0 mb-[18px] flex flex-wrap gap-[8px]">
                  {quiz.tags.map((tag, i) => (
                    <span
                      key={tag}
                      className={`text-[#0A3D37] rounded-[8px] py-[6px] px-[11px] text-[14.5px] leading-[1.4] font-semibold ${(i === 0) ? "bg-[#D3E6E1]" : "bg-[#F4F0E5]"}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  className="fcl fare-link mt-auto flex gap-[8px] items-center justify-center no-underline bg-[#0A3D37] text-[#FFFFFF] rounded-[8px] py-[11px] px-[16px] text-[16.5px] leading-[24px] font-semibold"
                  aria-label={`${quiz.action}, ${quiz.title}`}
                  href={quiz.href}
                >
                  <span>{quiz.action}</span>
                  <ArrowIcon size={15} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
