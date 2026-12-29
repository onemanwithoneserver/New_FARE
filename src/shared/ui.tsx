import { ArrowRight, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { CSSProperties, ReactNode, SVGProps } from 'react'
import { SmartLink } from './SmartLink'
import { green, line } from './theme'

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
      className="flex-none block"
      {...props}
    >
      {children}
    </svg>
  )
}

export const ArrowIcon = ({ size = 17 }: { size?: number }) => (
  <span
    aria-hidden="true"
    className="fare-arrow relative flex-none inline-flex items-center justify-center"
    style={{ width: size, height: size }}
  >
    <ChevronRight size={size} strokeWidth={2.25} className="fare-caret block" />
    <ArrowRight size={size} strokeWidth={2.15} className="fare-arrow-full absolute inset-0 block" />
  </span>
)

interface IconBadgeProps {
  children: ReactNode
  size?: number
  background?: string
  color?: string
  borderColor?: string
  radius?: number
  className?: string
  style?: CSSProperties
}

export function IconBadge({
  children,
  size = 40,
  background = 'rgba(10,61,55,0.07)',
  color = green,
  borderColor = 'transparent',
  radius = 8,
  className,
  style,
}: IconBadgeProps) {
  const safeRadius = radius === 999 || radius === 8 || radius === 4 || radius === 2 ? radius : radius <= 4 ? 4 : 8
  const hasBorder = borderColor !== 'transparent'
  return (
    <motion.span
      aria-hidden="true"
      className={`fare-icon-badge flex-none box-border inline-flex items-center justify-center${className ? ` ${className}` : ''}`}
      whileHover={{ scale: 1.07, rotate: -3 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      style={{ width: size, height: size, borderRadius: safeRadius, background, color, border: hasBorder ? `1px solid ${borderColor}` : '1px solid rgba(10,61,55,0.08)', ...style }}
    >
      {children}
    </motion.span>
  )
}

const buttonTones: Record<'gold' | 'ghost' | 'dark', string> = {
  gold: 'bg-[linear-gradient(135deg,#E6C258_0%,#DFB544_100%)] text-[#0A3D37]',
  ghost:
    'bg-[rgba(255,255,255,0.09)] text-[#FFFFFF] [border:1px_solid_rgba(255,255,255,0.24)] [backdrop-filter:blur(8px)] [-webkit-backdrop-filter:blur(8px)]',
  dark: 'bg-[linear-gradient(135deg,#0A3D37_0%,#12544C_100%)] text-[#FFFFFF]',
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
      className={`btn btn-${tone} fare-shimmer-btn relative overflow-hidden inline-block no-underline box-border rounded-[8px] text-[16.5px] leading-[24px] font-semibold text-center py-[13px] px-[25px] ${buttonTones[tone]}`}
      href={href}
      {...(external && { target: '_blank', rel: 'noopener' })}
    >
      <span className="relative z-[1] inline-flex items-center justify-center gap-[9px]">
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
    <ul className={`${className} m-0 p-0`}>
      {items.map((item) => (
        <li
          key={item}
          className={`fare-line-item list-none py-[9px] px-0 leading-[1.38] font-semibold text-[#0A3D37] ${(dotColor) ? "flex" : "block"} ${(dotColor) ? "items-center" : ""} ${(dotColor) ? "gap-[9px]" : ""}`}
          style={{ borderTop: line(alpha), fontSize }}
        >
          {dotColor && (
            <span
              aria-hidden="true"
              className="w-[6px] h-[6px] rounded-full flex-none" style={{ background: dotColor }}
            />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
