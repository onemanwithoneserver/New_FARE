import { ArrowRight } from 'lucide-react'
import type { CSSProperties, ReactNode, SVGProps } from 'react'
import { SmartLink } from './SmartLink'
import { bareList, gold, green, line } from './theme'

export function Icon({ size = 18, strokeWidth = 1.85, children, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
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

export const ArrowIcon = ({ size = 17 }: { size?: number }) => (
  <ArrowRight aria-hidden="true" size={size} strokeWidth={2.1} className="fare-arrow" style={{ flex: 'none', display: 'block' }} />
)

interface IconBadgeProps {
  children: ReactNode
  size?: number
  background?: string
  color?: string
  borderColor?: string
  radius?: number
  style?: CSSProperties
}

export function IconBadge({
  children,
  size = 40,
  background = 'rgba(11,59,54,0.07)',
  color = green,
  borderColor = 'rgba(11,59,54,0.09)',
  radius = 11,
  style,
}: IconBadgeProps) {
  return (
    <span
      aria-hidden="true"
      style={{
        flex: 'none',
        width: size,
        height: size,
        borderRadius: radius,
        background,
        color,
        boxShadow: `inset 0 0 0 1px ${borderColor}`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {children}
    </span>
  )
}

const buttonTones: Record<'gold' | 'ghost' | 'dark', CSSProperties> = {
  gold: { background: gold, color: green },
  ghost: { background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.28)' },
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
    <SmartLink
      className={`btn btn-${tone}`}
      href={href}
      {...(external && { target: '_blank', rel: 'noopener' })}
      style={{
        display: 'inline-block',
        textDecoration: 'none',
        boxSizing: 'border-box',
        borderRadius: 11,
        fontSize: 16.5,
        lineHeight: '24px',
        fontWeight: 600,
        textAlign: 'center',
        padding: '13px 24px',
        ...buttonTones[tone],
      }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
        {children}
        {arrow && <ArrowIcon />}
      </span>
    </SmartLink>
  )
}

interface LineListProps {
  items: string[]
  alpha?: number
  fontSize?: number
  className?: string
  dotColor?: string
}

export function LineList({ items, alpha = 0.16, fontSize = 16.5, className, dotColor }: LineListProps) {
  return (
    <ul className={className} style={bareList}>
      {items.map((item) => (
        <li
          key={item}
          style={{
            listStyle: 'none',
            borderTop: line(alpha),
            padding: '9px 0',
            fontSize,
            lineHeight: 1.38,
            fontWeight: 600,
            color: green,
            display: dotColor ? 'flex' : 'block',
            alignItems: dotColor ? 'center' : undefined,
            gap: dotColor ? 9 : undefined,
          }}
        >
          {dotColor && (
            <span
              aria-hidden="true"
              style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor, flex: 'none' }}
            />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
