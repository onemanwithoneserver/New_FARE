import { ArrowRight, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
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
  <span
    aria-hidden="true"
    className="fare-arrow"
    style={{
      position: 'relative',
      width: size,
      height: size,
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <ChevronRight size={size} strokeWidth={2.25} className="fare-caret" style={{ display: 'block' }} />
    <ArrowRight size={size} strokeWidth={2.15} className="fare-arrow-full" style={{ position: 'absolute', inset: 0, display: 'block' }} />
  </span>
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
  background = 'rgba(10,61,55,0.07)',
  color = green,
  borderColor = 'transparent',
  radius = 8,
  style,
}: IconBadgeProps) {
  const safeRadius = radius === 999 || radius === 8 || radius === 4 || radius === 2 ? radius : radius <= 4 ? 4 : 8
  const hasBorder = borderColor !== 'transparent'
  return (
    <motion.span
      aria-hidden="true"
      className="fare-icon-badge"
      whileHover={{ scale: 1.07, rotate: -3 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      style={{
        flex: 'none',
        width: size,
        height: size,
        borderRadius: safeRadius,
        background,
        color,
        border: hasBorder ? `1px solid ${borderColor}` : '1px solid rgba(10,61,55,0.08)',
        boxSizing: 'border-box',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {children}
    </motion.span>
  )
}

const buttonTones: Record<'gold' | 'ghost' | 'dark', CSSProperties> = {
  gold: {
    background: `linear-gradient(135deg, ${gold} 0%, #DFB544 100%)`,
    color: green,
  },
  ghost: {
    background: 'rgba(255,255,255,0.09)',
    color: '#FFFFFF',
    border: '1px solid rgba(255,255,255,0.24)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
  },
  dark: {
    background: `linear-gradient(135deg, ${green} 0%, #12544C 100%)`,
    color: '#FFFFFF',
  },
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
      className={`btn btn-${tone} fare-shimmer-btn`}
      href={href}
      {...(external && { target: '_blank', rel: 'noopener' })}
      style={{
        position: 'relative',
        overflow: 'hidden',
        display: 'inline-block',
        textDecoration: 'none',
        boxSizing: 'border-box',
        borderRadius: 8,
        fontSize: 16.5,
        lineHeight: '24px',
        fontWeight: 600,
        textAlign: 'center',
        padding: '13px 25px',
        ...buttonTones[tone],
      }}
    >
      <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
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
          className="fare-line-item"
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
