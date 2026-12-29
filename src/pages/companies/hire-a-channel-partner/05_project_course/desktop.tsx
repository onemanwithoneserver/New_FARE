import { Building2, Play } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, grey, ring, tight, wrap } from '../../../../shared/theme'
import { projectCourseContent, type CourseLesson } from './data'

export function ProjectBuildingArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 186" preserveAspectRatio="xMidYMid slice" style={{ display: 'block', width: '100%', height: 'auto' }}>
      <rect width="600" height="186" fill="#EEE8D8" />
      <path d="M0 162V108h44V84h50v30h40v48zM466 162v-54h38V78h48v26h48v58z" fill="#E5DBC2" />
      <g stroke="#0B3B36" strokeWidth="2" strokeLinejoin="round">
        <path d="M164 58h70v104h-70zM366 58h70v104h-70z" fill="#F2EDE1" />
        <path d="M282 12h36v14h-36z" fill="#E3C35A" />
        <path d="M234 26h132v136H234z" fill="#fff" />
        <path d="M158 52h76v6h-76zM366 52h76v6h-76zM228 22h144v6H228z" fill="#0B3B36" />
      </g>
      <g fill="none" stroke="#3EB1A4" strokeWidth="10">
        <path d="M174 70h50M174 88h50M174 106h50M174 124h50M174 142h50M376 70h50M376 88h50M376 106h50M376 124h50M376 142h50" strokeDasharray="20 10" />
        <path d="M244 40h16M340 40h16M244 58h16M340 58h16M244 76h16M340 76h16M244 94h16M340 94h16M244 112h16M340 112h16M244 130h16M340 130h16" />
      </g>
      <path d="M274 34h52v12h-52zM274 52h52v12h-52zM274 70h52v12h-52zM274 88h52v12h-52zM274 106h52v12h-52zM274 124h52v12h-52z" fill="#27665E" />
      <path d="M274 70h52v12h-52z" fill="#E3C35A" />
      <path d="M270 43h60M270 61h60M270 79h60M270 97h60M270 115h60M270 133h60" stroke="#fff" strokeWidth="6" />
      <path d="M270 40h60v6h-60zM270 58h60v6h-60zM270 76h60v6h-60zM270 94h60v6h-60zM270 112h60v6h-60zM270 130h60v6h-60zM300 34v102" fill="none" stroke="#0B3B36" strokeWidth="1.3" />
      <path d="M284 146h32v16h-32z" fill="#0B3B36" />
      <path d="M276 142h48v5h-48z" fill="#E3C35A" stroke="#0B3B36" strokeWidth="1.3" />
      <path d="M0 162h600v24H0z" fill="#E0D6B8" />
      <path d="M284 162h32l14 24h-60z" fill="#fff" />
      <path d="M0 162h600" stroke="#0B3B36" strokeWidth="2" />
      <g stroke="#0B3B36" strokeWidth="2">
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
      style={{
        background: bg,
        borderRadius: 16,
        padding: 'clamp(24px, 2.8cqw, 38px) clamp(24px, 2.8cqw, 40px)',
        boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)',
      }}
    >
      <p style={{ margin: 0, fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{label}</p>
      <div style={{ margin: '3px 0 18px' }}>
        <h3 style={{ margin: 0, color: green, fontSize: 27, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>{title}</h3>
      </div>
      <ol style={{ margin: 0, padding: 0 }}>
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
                    borderRadius: 10,
                    padding: '13px 14px',
                    margin: '8px -14px 0',
                  }
                : {
                    listStyle: 'none',
                    display: 'grid',
                    gridTemplateColumns: '38px minmax(0, 1fr)',
                    gap: '0 14px',
                    alignItems: 'start',
                    borderTop: '1px solid rgba(11, 59, 54, 0.22)',
                    padding: '12px 0',
                  }
            }
          >
            <span style={{ fontSize: 23, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, color: lesson.isQuiz ? green : darkGold }}>
              {lesson.num}
            </span>
            <span>
              <strong style={{ display: 'block', fontSize: 20, lineHeight: 1.28, fontWeight: 600, letterSpacing: tight, color: green }}>
                {lesson.title}
              </strong>
              <span style={{ display: 'block', marginTop: 2, fontSize: 16, lineHeight: 1.4, color: lesson.isQuiz ? '#3B3410' : grey }}>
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
    <section id="course" style={{ padding: 'clamp(48px, 4.6cqw, 66px) clamp(20px, 3.4cqw, 48px) 0' }}>
      <div style={wrap}>
        <Reveal>
          <p style={{ margin: '0 0 12px', color: darkGold, fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>{projectCourseContent.eyebrow}</p>
          <h2
            style={{
              margin: 0,
              color: green,
              fontWeight: 600,
              letterSpacing: tight,
              fontSize: 'clamp(28px, 2.9cqw, 42px)',
              lineHeight: 1.08,
              textWrap: 'balance',
            }}
          >
            {projectCourseContent.title}
          </h2>
          <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{projectCourseContent.subtitle}</p>

          <ol className="crl" style={{ margin: 'clamp(26px, 2.8cqw, 40px) 0 0', padding: 0, display: 'grid' }}>
            {projectCourseContent.relay.map((item) => (
              <li
                key={item.speaker}
                style={{
                  listStyle: 'none',
                  background: item.bg,
                  color: green,
                  padding: '24px 26px 28px',
                  boxSizing: 'border-box',
                  boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)',
                }}
              >
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: item.speakerColor }}>{item.speaker}</p>
                <p style={{ margin: '8px 0 0', fontSize: 23, lineHeight: 1.22, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                  {item.quote}
                </p>
              </li>
            ))}
          </ol>

          <div className="cpw" style={{ marginTop: 'clamp(40px, 4.8cqw, 68px)', display: 'grid', alignItems: 'center' }}>
            <div style={{ maxWidth: 560 }}>
              <h3 style={{ margin: 0, color: green, fontSize: 29, lineHeight: 1.18, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                {projectCourseContent.coursePitchTitle}
              </h3>
              <p style={{ margin: '8px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>
                {projectCourseContent.coursePitchBody}
              </p>
            </div>

            <div style={{ background: '#FFFFFF', borderRadius: 16, overflow: 'hidden', boxShadow: ring(0.1) }}>
              <p
                style={{
                  margin: 0,
                  padding: '14px 24px',
                  background: green,
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  fontSize: 19,
                  lineHeight: 1.3,
                  fontWeight: 600,
                  color: '#FFFFFF',
                }}
              >
                <Building2 aria-hidden="true" size={24} strokeWidth={1.8} style={{ color: gold, flex: 'none' }} />
                <span>{projectCourseContent.previewCompany}</span>
              </p>
              <div className="cpv" style={{ position: 'relative', overflow: 'hidden', background: '#EEF5F2', boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)' }}>
                <div className="cpa" aria-hidden="true">
                  <ProjectBuildingArt />
                </div>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: 68,
                    height: 68,
                    margin: '-34px 0 0 -34px',
                    borderRadius: '50%',
                    background: green,
                    boxShadow: ring(0.1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Play size={28} fill={gold} color={gold} style={{ marginLeft: 3 }} />
                </span>
              </div>
              <div style={{ padding: '20px 24px 24px' }}>
                <p style={{ margin: 0, fontSize: 23, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, color: green }}>
                  {projectCourseContent.previewTitle}
                </p>
                <p style={{ margin: '5px 0 16px', fontSize: 17, lineHeight: 1.45, color: grey }}>{projectCourseContent.previewMeta}</p>
                <div aria-hidden="true" style={{ height: 6, borderRadius: 3, background: '#ECE5D3', overflow: 'hidden' }}>
                  <div style={{ width: '25%', height: '100%', background: gold }} />
                </div>
                <p style={{ margin: '11px 0 0', fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: green }}>
                  {projectCourseContent.previewLesson}
                </p>
              </div>
            </div>
          </div>

          <div className="cl2" style={{ display: 'grid', marginTop: 'clamp(30px, 3.2cqw, 46px)' }}>
            <LessonPart {...projectCourseContent.part1} />
            <LessonPart {...projectCourseContent.part2} />
          </div>
          <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.5, color: grey }}>{projectCourseContent.footnote}</p>
        </Reveal>
      </div>
    </section>
  )
}
