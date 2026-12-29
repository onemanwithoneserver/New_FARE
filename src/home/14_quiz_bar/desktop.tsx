import { gold, green } from '../shared/theme'
import { Icon } from '../shared/ui'
import { quizBar, type QuizBarProps } from './data'

export default function QuizBarDesktop({ barRef, visible, onClose }: QuizBarProps) {
  return (
    <aside
      ref={barRef}
      className={visible ? 'qstrip show' : 'qstrip'}
      aria-label={quizBar.label}
      style={{ position: 'sticky', zIndex: 20, background: green, borderTop: `3px solid ${gold}`, boxShadow: '0 0 0 1px rgba(11,59,54,.1)', containerType: 'inline-size' }}
    >
      <div className="qsrow" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '9px 56px 9px 20px', position: 'relative' }}>
        <span className="qic" style={{ flex: 'none', width: 38, height: 38, borderRadius: '50%', background: 'rgba(227,195,90,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={21} stroke={gold} style={undefined}>
            <path d="M7.2 15 2.7 7.1a2 2 0 0 1 .1-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.1a2 2 0 0 1 .1 2.2L16.8 15" />
            <circle cx="12" cy="17" r="5" />
          </Icon>
        </span>
        <div className="qtx">
          <p className="q1" style={{ color: '#FFFFFF', fontSize: 20 }}>
            {quizBar.title}
          </p>
          <p className="q2" style={{ color: gold, fontSize: 17 }}>
            {quizBar.subtitle}
          </p>
        </div>
        <a className="qgo" href={quizBar.href} style={{ marginLeft: 10, display: 'inline-flex', alignItems: 'center', minHeight: 44, textDecoration: 'none' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, borderRadius: 10, background: gold, color: green, fontSize: 17, lineHeight: '22px', fontWeight: 600, padding: '10px 20px', whiteSpace: 'nowrap' }}>
            {quizBar.action}
            <Icon size={17} strokeWidth={2.2}>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </Icon>
          </span>
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close this bar"
          style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', width: 44, height: 44, border: 0, background: 'transparent', color: '#B9D8D5', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon size={20} strokeWidth={2} style={undefined}>
            <path d="M6 6l12 12M18 6L6 18" />
          </Icon>
        </button>
      </div>
    </aside>
  )
}
