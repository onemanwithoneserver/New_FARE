import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, grey, sectionStyle, tight, wrap } from '../../../../shared/theme'
import jobDesktopImg from '../../../../assets/images/hire-an-employee/v2-j4-d.jpg'
import jobMobileImg from '../../../../assets/images/hire-an-employee/v2-j4-m.jpg'
import templatesDesktopImg from '../../../../assets/images/hire-an-employee/v2-t4-d.jpg'
import templatesMobileImg from '../../../../assets/images/hire-an-employee/v2-t4-m.jpg'
import { funnelStages, quickPostHeader } from './data'

function StepBadge({ num }: { num: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        flex: 'none',
        width: 34,
        height: 34,
        borderRadius: '50%',
        background: green,
        color: gold,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 17,
        fontWeight: 600,
      }}
    >
      {num}
    </span>
  )
}

export default function HireEmployeeQuickPostDesktop() {
  return (
    <section id="post" style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <div style={wrap}>
        <Reveal>
          <p style={{ margin: '0 0 8px', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{quickPostHeader.eyebrow}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 64px', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 26 }}>
            <div style={{ flex: '1 1 460px', maxWidth: 820 }}>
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
                {quickPostHeader.title}
              </h2>
              <p style={{ margin: '12px 0 0', fontSize: 20, lineHeight: 1.55, color: grey, textWrap: 'pretty' }}>{quickPostHeader.subtitle}</p>
            </div>
          </div>

          <div className="pcp" style={{ background: '#F4F0E5', borderRadius: 8 }}>
            <div className="pc1" style={{ display: 'grid', alignItems: 'start' }}>
              <div>
                <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start', marginBottom: 16 }}>
                  <StepBadge num={quickPostHeader.step1.number} />
                  <div style={{ paddingTop: 3 }}>
                    <h3 style={{ margin: 0, fontWeight: 600, letterSpacing: tight, fontSize: 22, lineHeight: 1.28, color: green, textWrap: 'balance' }}>
                      {quickPostHeader.step1.title}
                    </h3>
                    <p style={{ margin: '3px 0 0', fontSize: 17, lineHeight: 1.45, color: grey }}>{quickPostHeader.step1.subtitle}</p>
                  </div>
                </div>
                <div style={{ background: '#FFFFFF', borderRadius: 8, overflow: 'hidden', boxShadow: '0 12px 28px -18px rgba(6,38,34,0.14)' }}>
                  <div className="cw">
                    <img
                      alt={quickPostHeader.step1.desktopAlt}
                      src={templatesDesktopImg}
                      loading="lazy"
                      style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1296 / 1440' }}
                    />
                  </div>
                  <div className="cs">
                    <img
                      alt={quickPostHeader.step1.mobileAlt}
                      src={templatesMobileImg}
                      loading="lazy"
                      style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '816 / 1610', objectFit: 'cover', objectPosition: 'center top' }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start', marginBottom: 16 }}>
                  <StepBadge num={quickPostHeader.step2.number} />
                  <div style={{ paddingTop: 3 }}>
                    <h3 style={{ margin: 0, fontWeight: 600, letterSpacing: tight, fontSize: 22, lineHeight: 1.28, color: green, textWrap: 'balance' }}>
                      {quickPostHeader.step2.title}
                    </h3>
                    <p style={{ margin: '3px 0 0', fontSize: 17, lineHeight: 1.45, color: grey }}>{quickPostHeader.step2.subtitle}</p>
                  </div>
                </div>
                <div style={{ background: '#FFFFFF', borderRadius: 8, overflow: 'hidden', boxShadow: '0 12px 28px -18px rgba(6,38,34,0.14)' }}>
                  <div className="cw">
                    <img
                      alt={quickPostHeader.step2.alt}
                      src={jobDesktopImg}
                      loading="lazy"
                      style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1120 / 1111' }}
                    />
                  </div>
                  <div className="cs">
                    <img
                      alt={quickPostHeader.step2.alt}
                      src={jobMobileImg}
                      loading="lazy"
                      style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '808 / 1312' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <p style={{ margin: '24px 0 0', fontSize: 17, lineHeight: 1.5, color: grey }}>
              {quickPostHeader.otherRolePrompt}
              <a
                href={quickPostHeader.otherRoleHref}
                target="_blank"
                rel="noopener"
                style={{ color: green, fontWeight: 600, textUnderlineOffset: 4, display: 'inline-block', padding: '4px 0' }}
              >
                {quickPostHeader.otherRoleLink}
              </a>
            </p>
          </div>

          <div className="pcp pf" style={{ background: '#EEF5F2', borderRadius: 8, boxShadow: '0 14px 32px -22px rgba(6,38,34,0.14)' }}>
            <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start', marginBottom: 16 }}>
              <StepBadge num={quickPostHeader.step3.number} />
              <div style={{ paddingTop: 3 }}>
                <h3 style={{ margin: 0, fontWeight: 600, letterSpacing: tight, fontSize: 22, lineHeight: 1.28, color: green, textWrap: 'balance' }}>
                  {quickPostHeader.step3.title}
                </h3>
                <p style={{ margin: '3px 0 0', fontSize: 17, lineHeight: 1.45, color: grey }}>{quickPostHeader.step3.subtitle}</p>
              </div>
            </div>

            <ol className="emp-fg" style={{ margin: '24px 0 0', padding: 0, display: 'grid' }}>
              {funnelStages.map((stage) => (
                <li key={stage.name} className="emp-fs" style={{ listStyle: 'none', minWidth: 0 }}>
                  <h4
                    className="emp-fh"
                    style={{
                      margin: 0,
                      boxSizing: 'border-box',
                      background: stage.headerBg,
                      color: stage.headerColor,
                      fontSize: 18,
                      lineHeight: 1.3,
                      fontWeight: 600,
                      padding: '15px 16px',
                    }}
                  >
                    {stage.name}
                  </h4>
                  <ul className="emp-fc" style={{ margin: 0, padding: 0, display: 'grid', gap: 9 }}>
                    {stage.candidates.map((cand) => (
                      <li
                        key={cand.name}
                        style={{
                          listStyle: 'none',
                          background: '#FFFFFF',
                          borderRadius: 8,
                          padding: '12px 15px',
                          boxShadow: '0 8px 20px -14px rgba(6,38,34,0.12)',
                        }}
                      >
                        <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.35, fontWeight: 600, color: green }}>{cand.name}</p>
                        <p style={{ margin: '1px 0 0', fontSize: 15, lineHeight: 1.4, color: grey }}>{cand.role}</p>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
