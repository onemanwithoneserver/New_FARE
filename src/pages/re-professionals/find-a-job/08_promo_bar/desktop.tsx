import { ArrowRight, User, X } from 'lucide-react'
import { gold, green } from '../../../../shared/theme'
import { promoBar, type PromoBarProps } from './data'

export default function FindAJobPromoBarDesktop({ barRef, visible, onClose }: PromoBarProps) {
  return (
    <aside
      ref={barRef}
      className={visible ? 'qstrip show' : 'qstrip'}
      aria-label={promoBar.label}
      style={{
        position: 'sticky',
        zIndex: 20,
        background: 'rgba(11, 59, 54, 0.96)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: `2.5px solid ${gold}`,
        boxShadow: '0 -6px 24px -14px rgba(7,42,38,0.35)',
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
            background: 'rgba(227,195,90,0.16)',
            boxShadow: 'inset 0 0 0 1px rgba(227,195,90,0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: gold,
          }}
        >
          <User aria-hidden="true" size={19} strokeWidth={2} />
        </span>
        <div className="qtx">
          <p className="q1" style={{ color: '#FFFFFF', fontSize: 19 }}>
            {promoBar.title}
          </p>
          <p className="q2" style={{ color: gold, fontSize: 16.5 }}>
            <s style={{ fontWeight: 400 }}>{promoBar.struckPrice}</s>
            {promoBar.subtitle}
          </p>
        </div>
        <a className="qgo" href={promoBar.href} style={{ marginLeft: 10, display: 'inline-flex', alignItems: 'center', minHeight: 42, textDecoration: 'none' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              borderRadius: 10,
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
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
          </span>
        </a>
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
          <X aria-hidden="true" size={18} strokeWidth={2.1} />
        </button>
      </div>
    </aside>
  )
}
