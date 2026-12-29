import type { CSSProperties, ReactNode, SVGProps } from 'react'
import { bareList, gold, green, line } from './theme'

export function Icon({ size = 18, strokeWidth = 1.9, children, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: 'none', display: 'block' }}
      {...props}
    >
      {children}
    </svg>
  )
}

export const ArrowIcon = () => (
  <Icon>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Icon>
)

const buttonTones: Record<'gold' | 'ghost' | 'dark', CSSProperties> = {
  gold: { background: gold, color: green },
  ghost: { background: 'rgba(255,255,255,.1)', color: '#FFFFFF', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.3)' },
  dark: { background: green, color: '#FFFFFF' },
}

interface ButtonProps {
  href: string
  tone?: keyof typeof buttonTones
  arrow?: boolean
  external?: boolean
  children: ReactNode
}

export function Button({ href, tone = 'dark', arrow = true, external, children }: ButtonProps) {
  return (
    <a
      className="btn"
      href={href}
      {...(external && { target: '_blank', rel: 'noopener' })}
      style={{
        display: 'inline-block',
        textDecoration: 'none',
        boxSizing: 'border-box',
        borderRadius: 10,
        fontSize: 17,
        lineHeight: '24px',
        fontWeight: 600,
        textAlign: 'center',
        padding: '14px 26px',
        ...buttonTones[tone],
      }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        {children}
        {arrow && <ArrowIcon />}
      </span>
    </a>
  )
}

interface LineListProps {
  items: string[]
  alpha?: number
  fontSize?: number
  className?: string
}

export function LineList({ items, alpha = 0.22, fontSize = 17, className }: LineListProps) {
  return (
    <ul className={className} style={bareList}>
      {items.map((item) => (
        <li key={item} style={{ listStyle: 'none', borderTop: line(alpha), padding: '8px 0', fontSize, lineHeight: 1.35, fontWeight: 600, color: green }}>
          {item}
        </li>
      ))}
    </ul>
  )
}
