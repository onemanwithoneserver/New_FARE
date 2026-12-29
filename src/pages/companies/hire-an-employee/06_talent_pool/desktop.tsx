import { IdCard, ShieldCheck } from 'lucide-react'
import { Reveal } from '../../../../shared/motion'
import { darkGold, gold, green, grey, sectionStyle, tight, wrap } from '../../../../shared/theme'
import { roleTiers, talentPoolContent } from './data'

export default function HireEmployeeTalentPoolDesktop() {
  return (
    <section className="cq poolw" style={{ ...sectionStyle, paddingTop: 40, overflow: 'hidden' }}>
      <Reveal>
        <div
          style={{
            ...wrap,
            background: '#F0F5F2',
            borderRadius: 16,
            padding: 'clamp(30px, 3.4cqw, 52px) clamp(18px, 4cqw, 56px)',
            boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.12)',
          }}
        >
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
            {talentPoolContent.titleLead}
            <span style={{ color: '#1F7A70' }}>{talentPoolContent.titleAccent}</span>
          </h2>
          <p style={{ margin: '12px 0 24px', fontSize: 19, lineHeight: 1.55, color: grey }}>{talentPoolContent.intro}</p>

          <div className="wg" style={{ display: 'grid' }}>
            <div className="wl">
              <p style={{ margin: '0 0 9px', fontSize: 19, lineHeight: 1.3, fontWeight: 600, color: darkGold }}>{talentPoolContent.bringsTitle}</p>
              <ul style={{ margin: 0, padding: 0 }}>
                {talentPoolContent.bringsItems.map((item) => (
                  <li
                    key={item}
                    style={{
                      listStyle: 'none',
                      borderTop: '1px solid rgba(11, 59, 54, 0.18)',
                      padding: '8px 0',
                      fontSize: 17,
                      lineHeight: 1.35,
                      fontWeight: 600,
                      color: green,
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="wl">
              <p style={{ margin: '0 0 9px', fontSize: 19, lineHeight: 1.3, fontWeight: 600, color: darkGold }}>{talentPoolContent.keepsTitle}</p>
              <ul style={{ margin: 0, padding: 0 }}>
                {talentPoolContent.keepsItems.map((item) => (
                  <li
                    key={item}
                    style={{
                      listStyle: 'none',
                      borderTop: '1px solid rgba(11, 59, 54, 0.18)',
                      padding: '8px 0',
                      fontSize: 17,
                      lineHeight: 1.35,
                      fontWeight: 600,
                      color: green,
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                background: '#FAF3DD',
                color: green,
                borderRadius: 12,
                padding: '22px 22px 24px',
                boxSizing: 'border-box',
                boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)',
              }}
            >
              <IdCard aria-hidden="true" size={28} strokeWidth={1.7} style={{ display: 'block', color: green }} />
              <h3 style={{ margin: '12px 0 0', fontSize: 23, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                {talentPoolContent.profileCard.title}
              </h3>
              <p style={{ margin: '8px 0 0', fontSize: 17, lineHeight: 1.45, fontWeight: 500, textWrap: 'pretty' }}>
                {talentPoolContent.profileCard.text}
              </p>
            </div>

            <div
              style={{
                background: '#EEF5F2',
                color: green,
                borderRadius: 12,
                padding: '22px 22px 24px',
                boxSizing: 'border-box',
                boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)',
              }}
            >
              <ShieldCheck aria-hidden="true" size={28} strokeWidth={1.7} style={{ display: 'block', color: green }} />
              <h3 style={{ margin: '12px 0 0', fontSize: 23, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }}>
                {talentPoolContent.verifiedCard.title}
              </h3>
              <p style={{ margin: '8px 0 0', fontSize: 17, lineHeight: 1.45, fontWeight: 500, textWrap: 'pretty' }}>
                {talentPoolContent.verifiedCard.text}
              </p>
            </div>
          </div>

          <p style={{ margin: '28px 0 11px', fontSize: 16, lineHeight: 1.4, fontWeight: 600, color: darkGold }}>{talentPoolContent.whoLabel}</p>

          <ol className="l3g" style={{ margin: 0, padding: 0, display: 'grid', borderBottom: `5px solid ${gold}` }}>
            {roleTiers.map((tier) => (
              <li
                key={tier.title}
                className={tier.className}
                style={{
                  position: 'relative',
                  listStyle: 'none',
                  background: tier.background,
                  color: green,
                  boxSizing: 'border-box',
                  padding: '22px 24px 26px',
                  boxShadow: 'inset 0 0 0 1px rgba(11,59,54,0.09)',
                }}
              >
                <h3 style={{ margin: 0, fontSize: 27, lineHeight: 1.2, fontWeight: 600, letterSpacing: tight }}>{tier.title}</h3>
                <p style={{ margin: '5px 0 18px', fontSize: 16, lineHeight: 1.45, fontWeight: 500 }}>{tier.subtitle}</p>
                <div className="l3c" style={{ display: 'grid', gap: '18px 22px' }}>
                  {tier.groups.map((grp) => (
                    <div key={grp.label}>
                      <p style={{ margin: '0 0 7px', fontSize: 15, lineHeight: 1.35, fontWeight: 600, color: '#234842' }}>{grp.label}</p>
                      <ul style={{ margin: 0, padding: 0 }}>
                        {grp.roles.map((role) => (
                          <li
                            key={role}
                            style={{
                              listStyle: 'none',
                              borderTop: '1px solid rgba(11, 59, 54, 0.22)',
                              padding: '8px 0',
                              fontSize: 16.5,
                              lineHeight: 1.32,
                              fontWeight: 600,
                            }}
                          >
                            {role}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          <div className="mrd" style={{ marginTop: 26, display: 'grid', gap: '16px 34px', alignItems: 'center' }}>
            <div>
              <p style={{ margin: 0, color: green, fontSize: 21, lineHeight: 1.3, fontWeight: 600, letterSpacing: tight }}>
                {talentPoolContent.moreLabel}
              </p>
            </div>
            <ul className="mrl" style={{ margin: 0, padding: 0, display: 'grid', gap: 9 }}>
              {talentPoolContent.moreDepartments.map((dept) => (
                <li
                  key={dept}
                  style={{
                    listStyle: 'none',
                    border: '1.5px dashed rgba(227, 195, 90, 0.6)',
                    borderRadius: 9,
                    padding: '11px 14px',
                    color: grey,
                    fontSize: 16.5,
                    lineHeight: 1.35,
                    fontWeight: 600,
                  }}
                >
                  {dept}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
