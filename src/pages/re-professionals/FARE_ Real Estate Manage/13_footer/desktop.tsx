import { EnvelopeSimple, MapPin, PhoneCall } from '@phosphor-icons/react'
import logo from '../../../../assets/images/home/fare-logo-white.png'
import { SmartLink } from '../../../../shared/SmartLink'
import { Icon } from '../../../../shared/ui'
import { contact, legal, linkGroups, socials, tagline } from './data'


export default function FooterDesktop() {
  return (
    <footer
      className="ftq [background:linear-gradient(180deg,#08302B_0%,#062622_100%)] [border-top:2px_solid_rgba(230,194,88,0.34)] text-[#AEC5C3] text-[15.5px] leading-[1.58]"
    >
      <div className="max-w-[1296px] my-0 mx-auto pt-[48px] px-[clamp(20px,3.4cqw,48px)] pb-0 box-content">
        <div className="ftg">
          <div className="ftb">
            <img src={logo} alt="FARE, Finishing Academy for Real Estate" className="w-[126px] h-auto block" />
            <p className="mt-[14px] mx-0 mb-[18px] max-w-[300px] text-[#C2D4D2]">{tagline}</p>
            <div className="flex flex-wrap gap-[10px]">
              {socials.map(({ kind, label, href, icon }) => (
                <a
                  key={label}
                  className={`${`flk fsoc fsoc-${kind}`} inline-flex items-center justify-center w-[42px] h-[42px] box-border rounded-full bg-[rgba(255,255,255,0.08)] [border:1px_solid_rgba(255,255,255,0.16)] text-[#EAE3CE] no-underline`}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={18} strokeWidth={1.9}>
                    {icon}
                  </Icon>
                </a>
              ))}
            </div>
          </div>
          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mt-0 mx-0 mb-[12px] text-[#E6C258] text-[16px] leading-[1.4] font-semibold">{group.title}</h2>
              <ul className="m-0 p-0 list-none">
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    <SmartLink className="flk text-[#EAE3CE] underline decoration-dotted decoration-[1.5px] decoration-[rgba(230,194,88,0.56)] underline-offset-[5px] inline-block py-[5px] px-0" href={href}>
                      {label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="ftc">
            <h2 className="mt-0 mx-0 mb-[12px] text-[#E6C258] text-[16px] leading-[1.4] font-semibold">
              <SmartLink
                className="flk text-[#E6C258] underline decoration-dotted decoration-[1.5px] decoration-[rgba(230,194,88,0.72)] underline-offset-[5px]"
                href={contact.href}
              >
                {contact.title}
              </SmartLink>
            </h2>
            <address className="max-w-[330px] grid gap-[2px] not-italic">
              <a className="flk inline-flex items-center gap-[9px] text-[#EAE3CE] underline decoration-dotted decoration-[1.5px] decoration-[rgba(230,194,88,0.56)] underline-offset-[5px] py-[5px] px-0" href={contact.phoneHref}>
                <PhoneCall aria-hidden="true" size={16} weight="duotone" className="text-[#E6C258] flex-none" />
                <span>{contact.phone}</span>
              </a>
              <a className="flk inline-flex items-center gap-[9px] text-[#EAE3CE] underline decoration-dotted decoration-[1.5px] decoration-[rgba(230,194,88,0.56)] underline-offset-[5px] py-[5px] px-0" href={`mailto:${contact.email}`}>
                <EnvelopeSimple aria-hidden="true" size={16} weight="duotone" className="text-[#E6C258] flex-none" />
                <span>{contact.email}</span>
              </a>
              <p className="mt-[6px] mx-0 mb-0 flex items-start gap-[9px] text-[#B4C9C7]">
                <MapPin aria-hidden="true" size={16} weight="duotone" className="text-[#E6C258] flex-none mt-[4px]" />
                <span>{contact.address}</span>
              </p>
            </address>
          </div>
        </div>
        <div
          className="mt-[34px] [border-top:1px_solid_rgba(255,255,255,0.14)] pt-[16px] px-0 pb-[22px] flex flex-wrap gap-y-[4px] gap-x-[28px] justify-between items-center text-[14.5px]"
        >
          <p className="m-0">{legal.copyright}</p>
          <p className="m-0 flex flex-wrap gap-y-[0] gap-x-[24px]">
            {legal.links.map((label) => (
              <span key={label} className="flk text-[#EAE3CE] underline decoration-dotted decoration-[1.5px] decoration-[rgba(230,194,88,0.56)] underline-offset-[5px] inline-block py-[5px] px-0 cursor-default">
                {label}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
