import { ArrowRight, MessageCircle, X } from 'lucide-react'
import { gold, green } from '../../../../shared/theme'
import { teamPromoBar, type TeamPromoBarProps } from './data'

export default function ImproveTeamPromoBarDesktop({ barRef, visible, onClose }: TeamPromoBarProps) {
  return (
    <aside
      ref={barRef}
      className={visible ? 'qstrip show' : 'qstrip'}
      aria-label={teamPromoBar.label}
      style={{
        position: 'sticky',
        zIndex: 20,
        background: 'rgba(11, 59, 54, 0.96)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: `3px solid ${gold}`,
        boxShadow: '0 -6px 24px -14px rgba(7,42,38,0.35)',
        containerType: 'inline-size',
      }}
    >
      <div className="qsrow" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '9px 56px 9px 20px', position: 'relative' }}>
        <span
          className="qic"
          style={{
            flex: 'none',
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: 'rgba(227, 195, 90, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: gold,
          }}
        >
          <MessageCircle aria-hidden="true" size={20} strokeWidth={1.9} />
        </span>
        <div className="qtx">
          <p className="q1" style={{ color: '#FFFFFF', fontSize: 20 }}>
            {teamPromoBar.line1}
          </p>
          <p className="q2" style={{ color: gold, fontSize: 17 }}>
            {teamPromoBar.line2}
          </p>
        </div>
        <a
          href={teamPromoBar.href}
          target="_blank"
          rel="noopener"
          className="qgo"
          style={{ marginLeft: 10, display: 'inline-flex', alignItems: 'center', minHeight: 44, textDecoration: 'none' }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              borderRadius: 10,
              background: gold,
              color: green,
              fontSize: 17,
              lineHeight: '22px',
              fontWeight: 600,
              padding: '10px 20px',
              whiteSpace: 'nowrap',
            }}
          >
            <span>{teamPromoBar.action}</span>
            <ArrowRight aria-hidden="true" size={17} strokeWidth={2.2} />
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
