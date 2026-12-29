import { IdentificationCard, ShieldCheck } from '@phosphor-icons/react'
import { Reveal } from '../../../../shared/motion'
import { roleTiers, talentPoolContent } from './data'

export default function HireEmployeeTalentPoolDesktop() {
  return (
    <section className="cq poolw pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0 pt-[40px] overflow-hidden">
      <Reveal>
        <div
          className="max-w-[1296px] my-0 mx-auto box-border bg-[#EBF3F0] rounded-[8px] py-[clamp(30px,3.4cqw,52px)] px-[clamp(18px,4cqw,56px)]"
        >
          <h2
            className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[clamp(28px,2.9cqw,42px)] leading-[1.08] text-balance"
          >
            {talentPoolContent.titleLead}
            <span className="text-[#1F7A70]">{talentPoolContent.titleAccent}</span>
          </h2>
          <p className="mt-[12px] mx-0 mb-[24px] text-[19px] leading-[1.55] text-[#3F484A]">{talentPoolContent.intro}</p>

          <div className="wg grid">
            <div className="wl">
              <p className="mt-0 mx-0 mb-[9px] text-[19px] leading-[1.3] font-semibold text-[#966E1B]">{talentPoolContent.bringsTitle}</p>
              <ul className="m-0 p-0">
                {talentPoolContent.bringsItems.map((item) => (
                  <li
                    key={item}
                    className="list-none [border-top:1px_solid_rgba(10,61,55,0.09)] py-[8px] px-0 text-[17px] leading-[1.35] font-semibold text-[#0A3D37]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="wl">
              <p className="mt-0 mx-0 mb-[9px] text-[19px] leading-[1.3] font-semibold text-[#966E1B]">{talentPoolContent.keepsTitle}</p>
              <ul className="m-0 p-0">
                {talentPoolContent.keepsItems.map((item) => (
                  <li
                    key={item}
                    className="list-none [border-top:1px_solid_rgba(10,61,55,0.09)] py-[8px] px-0 text-[17px] leading-[1.35] font-semibold text-[#0A3D37]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="bg-[#FBF3DB] text-[#0A3D37] rounded-[8px] pt-[22px] px-[22px] pb-[24px] box-border"
            >
              <IdentificationCard aria-hidden="true" size={30} weight="duotone" className="block text-[#0A3D37]" />
              <h3 className="mt-[12px] mx-0 mb-0 text-[23px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                {talentPoolContent.profileCard.title}
              </h3>
              <p className="mt-[8px] mx-0 mb-0 text-[17px] leading-[1.45] font-medium text-pretty">
                {talentPoolContent.profileCard.text}
              </p>
            </div>

            <div
              className="bg-[#EEF5F2] text-[#0A3D37] rounded-[8px] pt-[22px] px-[22px] pb-[24px] box-border"
            >
              <ShieldCheck aria-hidden="true" size={30} weight="duotone" className="block text-[#0A3D37]" />
              <h3 className="mt-[12px] mx-0 mb-0 text-[23px] leading-[1.2] font-semibold tracking-[-0.018em] text-balance">
                {talentPoolContent.verifiedCard.title}
              </h3>
              <p className="mt-[8px] mx-0 mb-0 text-[17px] leading-[1.45] font-medium text-pretty">
                {talentPoolContent.verifiedCard.text}
              </p>
            </div>
          </div>

          <p className="mt-[28px] mx-0 mb-[11px] text-[16px] leading-[1.4] font-semibold text-[#966E1B]">{talentPoolContent.whoLabel}</p>

          <ol className="l3g m-0 p-0 grid [border-bottom:5px_solid_#E6C258]">
            {roleTiers.map((tier) => (
              <li
                key={tier.title}
                className={`${tier.className} relative list-none text-[#0A3D37] box-border pt-[22px] px-[24px] pb-[26px]`}
                style={{ background: tier.background }}
              >
                <h3 className="m-0 text-[27px] leading-[1.2] font-semibold tracking-[-0.018em]">{tier.title}</h3>
                <p className="mt-[5px] mx-0 mb-[18px] text-[16px] leading-[1.45] font-medium">{tier.subtitle}</p>
                <div className="l3c grid gap-y-[18px] gap-x-[22px]">
                  {tier.groups.map((grp) => (
                    <div key={grp.label}>
                      <p className="mt-0 mx-0 mb-[7px] text-[15px] leading-[1.35] font-semibold text-[#234842]">{grp.label}</p>
                      <ul className="m-0 p-0">
                        {grp.roles.map((role) => (
                          <li
                            key={role}
                            className="list-none [border-top:1px_solid_rgba(10,61,55,0.1)] py-[8px] px-0 text-[16.5px] leading-[1.32] font-semibold"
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

          <div className="mrd mt-[26px] grid gap-y-[16px] gap-x-[34px] items-center">
            <div>
              <p className="m-0 text-[#0A3D37] text-[21px] leading-[1.3] font-semibold tracking-[-0.018em]">
                {talentPoolContent.moreLabel}
              </p>
            </div>
            <ul className="mrl m-0 p-0 grid gap-[9px]">
              {talentPoolContent.moreDepartments.map((dept) => (
                <li
                  key={dept}
                  className="list-none [border:1.5px_dashed_rgba(227,195,90,0.6)] rounded-[8px] py-[11px] px-[14px] text-[#3F484A] text-[16.5px] leading-[1.35] font-semibold"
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
