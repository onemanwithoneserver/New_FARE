import { Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
import menMeetImg from '../../../../assets/images/hire-associates-leads/v5-men-meet.jpg'
import menScoreImg from '../../../../assets/images/hire-associates-leads/v5-men-score.jpg'
import visCardImg from '../../../../assets/images/hire-associates-leads/v5-vis-card.jpg'
import visQuizImg from '../../../../assets/images/hire-associates-leads/v6-vis-quiz.jpg'
import { waysContent } from './data'

const imageMap = {
  visQuiz: visQuizImg,
  visCard: visCardImg,
  menMeet: menMeetImg,
  menScore: menScoreImg,
}

export default function HireAssociatesWaysDesktop() {
  return (
    <section
      id="how"
      className="bg-[#0A3D37] mt-[clamp(56px,5.6cqw,80px)] py-[clamp(56px,5.6cqw,80px)] px-[clamp(20px,3.4cqw,48px)]"
    >
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <h2
            className="m-0 text-[#FFFFFF] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {waysContent.titleLead}
            <span className="block text-[#E6C258]">{waysContent.titleAccent}</span>
          </h2>

          <ul className="mt-[clamp(30px,3.2cqw,46px)] mx-0 mb-0 p-0">
            {waysContent.ways.map((way) => (
              <li
                key={way.id}
                className="pwr list-none [border-top:1px_solid_rgba(143,199,190,0.4)] grid items-center"
              >
                <div>
                  <h3 className="m-0 text-[#FFFFFF] text-[29px] leading-[1.18] font-semibold tracking-[-0.018em] text-balance">
                    {way.title}
                  </h3>
                  <p className="mt-[6px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#E6DCC4] text-pretty">{way.subtitle}</p>
                  <div className="mt-[20px]">
                    <ul className="m-0 p-0">
                      {way.bullets.map((b) => (
                        <li
                          key={b}
                          className="list-none [border-top:1px_solid_rgba(255,255,255,0.24)] py-[8px] px-0 text-[18px] leading-[1.35] font-semibold text-[#FFFFFF]"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-[16px] mx-0 mb-0 text-[17px] leading-[1.4] font-semibold text-[#E6C258]">{way.bestFor}</p>
                </div>

                <div className="psh grid">
                  {way.figures.map((fig) => (
                    <figure key={fig.id} className={`${fig.className} m-0`}>
                      <ProgressiveImage
                        alt={fig.alt}
                        width={fig.width}
                        height={fig.height}
                        src={imageMap[fig.id]}
                        skeletonBg="rgba(255,255,255,0.08)"
                        className="w-full h-auto rounded-[8px]"
                      />
                      <figcaption className="mt-[12px] mx-0 mb-0 text-[17px] leading-[1.4] text-[#D9E3DF]">{fig.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-[8px] mx-0 mb-0 text-[15px] leading-[1.5] text-[#C9D6D2]">{waysContent.footnote}</p>
        </Reveal>
      </div>
    </section>
  )
}
