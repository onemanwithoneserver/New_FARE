import { Buildings, Play } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { gold } from '../../../../shared/theme'
import { projectCourseContent, type CourseLesson } from './data'

export function ProjectBuildingArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 186" preserveAspectRatio="xMidYMid slice" className="block w-full h-auto">
      <rect width="600" height="186" fill="#EEE8D8" />
      <path d="M0 162V108h44V84h50v30h40v48zM466 162v-54h38V78h48v26h48v58z" fill="#E5DBC2" />
      <g stroke="#0A3D37" strokeWidth="2" strokeLinejoin="round">
        <path d="M164 58h70v104h-70zM366 58h70v104h-70z" fill="#F2EDE1" />
        <path d="M282 12h36v14h-36z" fill="#E6C258" />
        <path d="M234 26h132v136H234z" fill="#fff" />
        <path d="M158 52h76v6h-76zM366 52h76v6h-76zM228 22h144v6H228z" fill="#0A3D37" />
      </g>
      <g fill="none" stroke="#3EB1A4" strokeWidth="10">
        <path d="M174 70h50M174 88h50M174 106h50M174 124h50M174 142h50M376 70h50M376 88h50M376 106h50M376 124h50M376 142h50" strokeDasharray="20 10" />
        <path d="M244 40h16M340 40h16M244 58h16M340 58h16M244 76h16M340 76h16M244 94h16M340 94h16M244 112h16M340 112h16M244 130h16M340 130h16" />
      </g>
      <path d="M274 34h52v12h-52zM274 52h52v12h-52zM274 70h52v12h-52zM274 88h52v12h-52zM274 106h52v12h-52zM274 124h52v12h-52z" fill="#27665E" />
      <path d="M274 70h52v12h-52z" fill="#E6C258" />
      <path d="M270 43h60M270 61h60M270 79h60M270 97h60M270 115h60M270 133h60" stroke="#fff" strokeWidth="6" />
      <path d="M270 40h60v6h-60zM270 58h60v6h-60zM270 76h60v6h-60zM270 94h60v6h-60zM270 112h60v6h-60zM270 130h60v6h-60zM300 34v102" fill="none" stroke="#0A3D37" strokeWidth="1.3" />
      <path d="M284 146h32v16h-32z" fill="#0A3D37" />
      <path d="M276 142h48v5h-48z" fill="#E6C258" stroke="#0A3D37" strokeWidth="1.3" />
      <path d="M0 162h600v24H0z" fill="#E0D6B8" />
      <path d="M284 162h32l14 24h-60z" fill="#fff" />
      <path d="M0 162h600" stroke="#0A3D37" strokeWidth="2" />
      <g stroke="#0A3D37" strokeWidth="2">
        <path d="M36 164v-24M78 164v-32M132 164v-26M470 164v-26M524 164v-32M566 164v-24M248 164v-8M352 164v-8" />
        <g fill="#35A99B">
          <circle cx="36" cy="132" r="13" />
          <circle cx="78" cy="122" r="17" />
          <circle cx="132" cy="130" r="14" />
          <circle cx="470" cy="130" r="14" />
          <circle cx="524" cy="122" r="17" />
          <circle cx="566" cy="132" r="13" />
          <circle cx="248" cy="153" r="6" />
          <circle cx="352" cy="153" r="6" />
        </g>
      </g>
    </svg>
  )
}

function LessonPart({ label, title, bg, lessons }: { label: string; title: string; bg: string; lessons: CourseLesson[] }) {
  return (
    <div
      className="rounded-[8px] py-[clamp(24px,2.8cqw,38px)] px-[clamp(24px,2.8cqw,40px)]" style={{ background: bg }}
    >
      <p className="m-0 text-[17px] leading-[1.4] font-semibold text-[#966E1B]">{label}</p>
      <h3 className="mt-[3px] mx-0 mb-[18px] text-[#0A3D37] text-[27px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">{title}</h3>
      <ol className="m-0 p-0">
        {lessons.map((lesson) => (
          <li
            key={lesson.num}
            style={
              lesson.isQuiz
                ? {
                    listStyle: 'none',
                    display: 'grid',
                    gridTemplateColumns: '38px minmax(0, 1fr)',
                    gap: '0 14px',
                    alignItems: 'start',
                    background: '#F3E3B0',
                    borderRadius: 8,
                    padding: '13px 14px',
                    margin: '8px -14px 0',
                  }
                : {
                    listStyle: 'none',
                    display: 'grid',
                    gridTemplateColumns: '38px minmax(0, 1fr)',
                    gap: '0 14px',
                    alignItems: 'start',
                    borderTop: '1px solid rgba(10, 61, 55, 0.09)',
                    padding: '12px 0',
                  }
            }
          >
            <span className={`text-[23px] leading-[1.2] font-semibold tracking-[-0.018em] ${(lesson.isQuiz) ? "text-[#0A3D37]" : "text-[#966E1B]"}`}>
              {lesson.num}
            </span>
            <span>
              <strong className="block text-[20px] leading-[1.28] font-semibold tracking-[-0.018em] text-[#0A3D37]">
                {lesson.title}
              </strong>
              <span className={`block mt-[2px] text-[16px] leading-[1.4] ${(lesson.isQuiz) ? "text-[#3B3410]" : "text-[#3F484A]"}`}>
                {lesson.description}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function HireChannelPartnerCourseDesktop() {
  return (
    <section id="course" className="pt-[clamp(48px,4.6cqw,66px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <div className="max-w-[1296px] my-0 mx-auto box-border">
        <Reveal>
          <p className="mt-0 mx-0 mb-[12px] text-[#966E1B] text-[17px] leading-[1.4] font-semibold">{projectCourseContent.eyebrow}</p>
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {projectCourseContent.title}
          </h2>
          <p className="mt-[12px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">{projectCourseContent.subtitle}</p>

          <ol className="crl mt-[clamp(26px,2.8cqw,40px)] mx-0 mb-0 p-0 grid">
            {projectCourseContent.relay.map((item) => (
              <li
                key={item.speaker}
                className="list-none text-[#0A3D37] pt-[24px] px-[26px] pb-[28px] box-border" style={{ background: item.bg }}
              >
                <p className="m-0 text-[17px] leading-[1.4] font-semibold" style={{ color: item.speakerColor }}>{item.speaker}</p>
                <p className="mt-[8px] mx-0 mb-0 text-[23px] leading-[1.22] font-semibold tracking-[-0.018em] text-balance">
                  {item.quote}
                </p>
              </li>
            ))}
          </ol>

          <div className="cpw mt-[clamp(40px,4.8cqw,68px)] grid items-center">
            <div className="max-w-[560px]">
              <h3 className="m-0 text-[#0A3D37] text-[29px] leading-[1.18] font-semibold tracking-[-0.018em] text-balance">
                {projectCourseContent.coursePitchTitle}
              </h3>
              <p className="mt-[8px] mx-0 mb-0 text-[20px] leading-[1.55] text-[#3F484A] text-pretty">
                {projectCourseContent.coursePitchBody}
              </p>
            </div>

            <div className="bg-[#FFFFFF] rounded-[8px] overflow-hidden">
              <p
                className="m-0 py-[14px] px-[24px] bg-[#0A3D37] flex gap-[10px] items-center text-[19px] leading-[1.3] font-semibold text-[#FFFFFF]"
              >
                <Buildings aria-hidden="true" size={24} weight="duotone" className="text-[#E6C258] flex-none" />
                <span>{projectCourseContent.previewCompany}</span>
              </p>
              <div className="cpv relative overflow-hidden bg-[#EEF5F2]">
                <div className="cpa" aria-hidden="true">
                  <ProjectBuildingArt />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute left-[50%] top-[50%] w-[68px] h-[68px] mt-[-34px] mr-0 mb-0 ml-[-34px] rounded-full bg-[#0A3D37] shadow-[0_10px_24px_-10px_rgba(6,38,34,0.45)] flex items-center justify-center"
                >
                  <Play size={28} weight="fill" color={gold} className="ml-[3px]" />
                </span>
              </div>
              <div className="pt-[20px] px-[24px] pb-[24px]">
                <p className="m-0 text-[23px] leading-[1.2] font-semibold tracking-[-0.018em] text-[#0A3D37]">
                  {projectCourseContent.previewTitle}
                </p>
                <p className="mt-[5px] mx-0 mb-[16px] text-[17px] leading-[1.45] text-[#3F484A]">{projectCourseContent.previewMeta}</p>
                <div aria-hidden="true" className="h-[6px] rounded-[2px] bg-[#ECE5D3] overflow-hidden">
                  <div className="w-[25%] h-full bg-[#E6C258]" />
                </div>
                <p className="mt-[11px] mx-0 mb-0 text-[16px] leading-[1.4] font-semibold text-[#0A3D37]">
                  {projectCourseContent.previewLesson}
                </p>
              </div>
            </div>
          </div>

          <div className="cl2 grid mt-[clamp(30px,3.2cqw,46px)]">
            <LessonPart {...projectCourseContent.part1} />
            <LessonPart {...projectCourseContent.part2} />
          </div>
          <p className="mt-[14px] mx-0 mb-0 text-[15px] leading-[1.5] text-[#3F484A]">{projectCourseContent.footnote}</p>
        </Reveal>
      </div>
    </section>
  )
}
