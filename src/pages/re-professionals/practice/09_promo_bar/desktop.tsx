import { ChatCircleDots, X } from '@phosphor-icons/react'
import { SmartLink } from '../../../../shared/SmartLink'
import { gold, green } from '../../../../shared/theme'
import { ArrowIcon } from '../../../../shared/ui'
import { promoBar, type PromoBarProps } from './data'

export default function PracticePromoBarDesktop({ barRef, visible, onClose }: PromoBarProps) {
  return (
    <aside
      ref={barRef}
      className={visible ? 'qstrip show' : 'qstrip'}
      aria-label={promoBar.label}
      style={{
        position: 'sticky',
        zIndex: 20,
        background: 'rgba(6, 38, 34, 0.96)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: `2px solid ${gold}`,
        boxShadow: '0 -8px 26px -14px rgba(6,38,34,0.38)',
        containerType: 'inline-size',
      }}
    >
      <div className="qsrow" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '10px 56px 10px 20px', position: 'relative' }}>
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
          <ChatCircleDots aria-hidden="true" size={20} weight="duotone" />
        </span>
        <div className="qtx">
          <p className="q1" style={{ color: '#FFFFFF', fontSize: 19 }}>
            {promoBar.title}
          </p>
          <p className="q2" style={{ color: gold, fontSize: 16.5 }}>
            {promoBar.subtitle}
          </p>
        </div>
        <SmartLink className="qgo" href={promoBar.href} style={{ marginLeft: 10, display: 'inline-flex', alignItems: 'center', minHeight: 42, textDecoration: 'none' }}>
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
            }}
          >
            <span>{promoBar.action}</span>
            <ArrowIcon size={16} />
          </span>
        </SmartLink>
        <button
          type="button"
          className="qclose"
          onClick={onClose}
          aria-label="Close this bar"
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
      </div>
    </aside>
  )
}
