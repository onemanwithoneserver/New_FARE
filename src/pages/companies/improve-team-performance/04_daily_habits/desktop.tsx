import { Reveal } from '../../../../shared/motion'
import { dailyHabitsContent } from './data'

export default function ImproveTeamDailyHabitsDesktop() {
  return (
    <section id="one" className="pt-[clamp(48px,4.6cqw,66px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {dailyHabitsContent.title}
          </h2>
          <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{dailyHabitsContent.subtitle}</p>

          <ul className="twk mt-[clamp(26px,2.8cqw,40px)] mx-0 mb-0 p-0 grid">
            {dailyHabitsContent.cards.map((card) => (
              <li
                key={card.stage}
                className="list-none rounded-[8px] pt-[26px] px-[26px] pb-[30px]" style={{ background: card.bg }}
              >
                <p className="mt-0 mx-0 mb-[10px] text-[17px] leading-[1.4] font-semibold" style={{ color: card.stageColor }}>{card.stage}</p>
                <h3 className="m-0 text-[#0A3D37] text-[27px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                  {card.task}
                </h3>
              </li>
            ))}
          </ul>

          <figure className="mt-[clamp(36px,4cqw,56px)] mx-0 mb-0 [border-left:4px_solid_#E6C258] pt-[4px] pr-0 pb-[4px] pl-[clamp(18px,2cqw,28px)]">
            <blockquote
              className="m-0 text-[clamp(25px,2.4cqw,34px)] leading-[1.2] font-semibold tracking-[-0.018em] text-[#0A3D37] text-balance"
            >
              {dailyHabitsContent.quote}
            </blockquote>
            <figcaption className="mt-[10px] text-[17px] leading-[1.45] text-[#3F484A]">{dailyHabitsContent.author}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
