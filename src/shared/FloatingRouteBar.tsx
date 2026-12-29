import { CaretUp, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocation } from 'react-router-dom'
import { getFloatingBarConfig, renderFloatingBarIcon } from './floatingBarConfig'
import { usePageNavigation } from './navigation'
import { SmartLink } from './SmartLink'
import { EASE, gold, green } from './theme'
import { ArrowIcon } from './ui'

export function FloatingRouteBar() {
  const { pathname } = useLocation()
  const { quizBarMinimized, setQuizBarMinimized } = usePageNavigation()
  const config = getFloatingBarConfig(pathname)

  if (quizBarMinimized) {
    return (
      <div
        className="qfloat-dock"
        style={{
          position: 'sticky',
          bottom: 18,
          zIndex: 45,
          height: 0,
          overflow: 'visible',
          pointerEvents: 'none',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
          padding: '0 18px',
        }}
      >
        <motion.button
          key={`float-${config.id}`}
          type="button"
          className="qfloat-pill"
          onClick={() => setQuizBarMinimized(false)}
          aria-label={`Open ${config.shortName}`}
          title={config.title}
          initial={{ opacity: 0, scale: 0.84, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.24, ease: EASE }}
          style={{
            pointerEvents: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 9,
            height: 44,
            padding: '5px 14px 5px 6px',
            borderRadius: 999,
            background: 'rgba(6, 38, 34, 0.96)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: `1.5px solid ${gold}`,
            boxShadow: '0 12px 26px -10px rgba(6, 38, 34, 0.48)',
            color: '#FFFFFF',
            fontFamily: 'inherit',
            fontSize: 13.5,
            fontWeight: 600,
            lineHeight: 1,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          <motion.span
            key={config.id}
            initial={{ scale: 0.72, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="qfloat-ic"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'rgba(230, 194, 88, 0.18)',
              color: gold,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            {renderFloatingBarIcon(config.iconKey, 18)}
          </motion.span>
          <span style={{ color: '#FFFFFF', letterSpacing: '-0.01em' }}>{config.shortName}</span>
          <CaretUp aria-hidden="true" size={13} weight="bold" style={{ color: gold, flex: 'none', opacity: 0.9 }} />
        </motion.button>
      </div>
    )
  }

  return (
    <aside
      className="qstrip show"
      aria-label={config.subtitle ? `${config.title} ${config.subtitle}` : config.title}
      style={{
        position: 'sticky',
        bottom: 0,
        zIndex: 35,
        background: 'rgba(6, 38, 34, 0.96)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: `2px solid ${gold}`,
        boxShadow: '0 -8px 26px -14px rgba(6,38,34,0.38)',
        containerType: 'inline-size',
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={config.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="qsrow"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            padding: '10px 56px 10px 20px',
            position: 'relative',
          }}
        >
          <span
            className="qic"
            style={{
              flex: 'none',
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'rgba(230,194,88,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: gold,
            }}
          >
            {renderFloatingBarIcon(config.iconKey, 20)}
          </span>
          <div className="qtx">
            <p className="q1" style={{ color: '#FFFFFF', fontSize: 19 }}>
              {config.titleGold ? (
                <>
                  {config.titleLead}
                  <span style={{ color: gold }}>{config.titleGold}</span>
                  {config.titleTail}
                </>
              ) : (
                config.title
              )}
            </p>
            {(config.struckPrice || config.subtitle) && (
              <p className="q2" style={{ color: gold, fontSize: 16.5 }}>
                {config.struckPrice && <s style={{ fontWeight: 400 }}>{config.struckPrice}</s>}
                {config.subtitle}
              </p>
            )}
          </div>
          <SmartLink
            className="qgo"
            href={config.href}
            target={config.external ? '_blank' : undefined}
            rel={config.external ? 'noopener' : undefined}
            style={{ marginLeft: 10, display: 'inline-flex', alignItems: 'center', minHeight: 42, textDecoration: 'none' }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                borderRadius: 8,
                background: gold,
                color: green,
                fontSize: 16,
                lineHeight: '22px',
                fontWeight: 600,
                padding: '9px 18px',
                whiteSpace: 'nowrap',
                transition: 'background-color 0.2s ease',
              }}
            >
              <span>{config.action}</span>
              <ArrowIcon size={16} />
            </span>
          </SmartLink>
          <button
            type="button"
            className="qclose"
            onClick={() => setQuizBarMinimized(true)}
            aria-label="Minimize bar to floating icon"
            title="Minimize to floating icon"
            style={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: 0,
              background: 'transparent',
              color: '#B9D8D5',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X aria-hidden="true" size={18} weight="bold" />
          </button>
        </motion.div>
      </AnimatePresence>
    </aside>
  )
}
