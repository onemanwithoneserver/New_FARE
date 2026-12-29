import { AnimatePresence, motion } from 'motion/react'
import { useLocation } from 'react-router-dom'
import { getFloatingBarConfig, renderFloatingBarIcon } from './floatingBarConfig'
import { SmartLink } from './SmartLink'
import { EASE } from './theme'
import { ArrowIcon } from './ui'

export function FloatingRouteBar() {
  const { pathname } = useLocation()
  const config = getFloatingBarConfig(pathname)

  return (
    <aside
      className="qstrip show sticky bottom-0 z-[35] bg-[rgba(6,38,34,0.96)] [backdrop-filter:blur(12px)] [-webkit-backdrop-filter:blur(12px)] [border-top:2px_solid_#E6C258] shadow-[0_-8px_26px_-14px_rgba(6,38,34,0.38)] @container"
      aria-label={config.subtitle ? `${config.title} ${config.subtitle}` : config.title}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={config.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="qsrow flex items-center justify-center gap-[14px] py-[10px] px-[20px] relative"
        >
          <span
            className="qic flex-none w-[38px] h-[38px] rounded-full bg-[rgba(230,194,88,0.16)] flex items-center justify-center text-[#E6C258]"
          >
            {renderFloatingBarIcon(config.iconKey, 20)}
          </span>
          <div className="qtx">
            <p className="q1 text-[#FFFFFF] text-[19px]">
              {config.titleGold ? (
                <>
                  {config.titleLead}
                  <span className="text-[#E6C258]">{config.titleGold}</span>
                  {config.titleTail}
                </>
              ) : (
                config.title
              )}
            </p>
            {(config.struckPrice || config.subtitle) && (
              <p className="q2 text-[#E6C258] text-[16.5px]">
                {config.struckPrice && <s className="font-normal">{config.struckPrice}</s>}
                {config.subtitle}
              </p>
            )}
          </div>
          <SmartLink
            className="qgo ml-[10px] inline-flex items-center min-h-[42px] no-underline"
            href={config.href}
            target={config.external ? '_blank' : undefined}
            rel={config.external ? 'noopener' : undefined}
          >
            <span
              className="inline-flex items-center gap-[8px] rounded-[8px] bg-[#E6C258] text-[#0A3D37] text-[16px] leading-[22px] font-semibold py-[9px] px-[18px] whitespace-nowrap [transition:background-color_0.2s_ease]"
            >
              <span>{config.action}</span>
              <ArrowIcon size={16} />
            </span>
          </SmartLink>
        </motion.div>
      </AnimatePresence>
    </aside>
  )
}
