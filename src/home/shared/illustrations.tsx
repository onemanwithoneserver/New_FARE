import type { CSSProperties } from 'react'

const svgBase: CSSProperties = { display: 'block', width: '100%', height: 'auto' }

/** Clean architectural illustration for Plotted Development */
export function PlottedIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 112" style={svgBase}>
      <rect width="320" height="112" rx="10" fill="#ECE6D5" />
      {/* Subtle grid road lines */}
      <path d="M0 78h320M116 0v112M216 0v112" stroke="#FBFAF6" strokeWidth="8" />
      <path d="M0 78h320M116 0v112M216 0v112" stroke="#0B3B36" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 4" />
      {/* Plot parcels */}
      <rect x="20" y="16" width="84" height="50" rx="6" fill="#E3EFEC" stroke="#0B3B36" strokeOpacity="0.18" strokeWidth="1.2" />
      <rect x="128" y="16" width="76" height="50" rx="6" fill="#E3C35A" fillOpacity="0.45" stroke="#8A6620" strokeOpacity="0.4" strokeWidth="1.4" />
      <rect x="228" y="16" width="72" height="50" rx="6" fill="#F8F5EC" stroke="#0B3B36" strokeOpacity="0.18" strokeWidth="1.2" />
      {/* Boundary pegs on golden plot */}
      <circle cx="134" cy="22" r="2.6" fill="#0B3B36" />
      <circle cx="198" cy="22" r="2.6" fill="#0B3B36" />
      <circle cx="134" cy="60" r="2.6" fill="#0B3B36" />
      <circle cx="198" cy="60" r="2.6" fill="#0B3B36" />
      {/* Landscaped trees */}
      <circle cx="42" cy="40" r="10" fill="#2F7F76" fillOpacity="0.8" />
      <circle cx="62" cy="46" r="7" fill="#5BB7AD" fillOpacity="0.85" />
      <circle cx="256" cy="38" r="9" fill="#2F7F76" fillOpacity="0.65" />
      <circle cx="278" cy="48" r="6" fill="#5BB7AD" fillOpacity="0.75" />
      {/* Lower green avenue strips */}
      <rect x="20" y="88" width="84" height="14" rx="4" fill="#D4E6E1" />
      <rect x="128" y="88" width="76" height="14" rx="4" fill="#D4E6E1" />
      <rect x="228" y="88" width="72" height="14" rx="4" fill="#D4E6E1" />
    </svg>
  )
}

/** Clean architectural illustration for Commercial Real Estate */
export function CommercialIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 112" style={svgBase}>
      <rect width="320" height="112" rx="10" fill="#E6F0ED" />
      {/* Horizon ground */}
      <rect x="0" y="92" width="320" height="20" fill="#D5E5E0" />
      {/* Secondary office tower */}
      <rect x="38" y="34" width="66" height="58" rx="4" fill="#FFFFFF" stroke="#0B3B36" strokeOpacity="0.22" strokeWidth="1.4" />
      <g stroke="#5BB7AD" strokeWidth="3" strokeLinecap="round">
        <path d="M50 48h42M50 59h42M50 70h42M50 81h24" />
      </g>
      {/* Main modern commercial glass tower */}
      <rect x="114" y="14" width="92" height="78" rx="5" fill="#0B3B36" />
      <rect x="122" y="24" width="76" height="6" rx="2" fill="#E3C35A" />
      <g fill="#2F7F76">
        <rect x="122" y="36" width="22" height="9" rx="2" />
        <rect x="149" y="36" width="22" height="9" rx="2" />
        <rect x="176" y="36" width="22" height="9" rx="2" />
        <rect x="122" y="50" width="22" height="9" rx="2" />
        <rect x="149" y="50" width="22" height="9" rx="2" fill="#E3C35A" fillOpacity="0.85" />
        <rect x="176" y="50" width="22" height="9" rx="2" />
        <rect x="122" y="64" width="22" height="9" rx="2" />
        <rect x="149" y="64" width="22" height="9" rx="2" />
        <rect x="176" y="64" width="22" height="9" rx="2" />
      </g>
      {/* Glass lobby entrance */}
      <rect x="144" y="78" width="32" height="14" rx="2" fill="#E3C35A" />
      {/* Showroom / warehouse pavilion */}
      <rect x="216" y="46" width="68" height="46" rx="4" fill="#FAF3DD" stroke="#0B3B36" strokeOpacity="0.2" strokeWidth="1.4" />
      <rect x="226" y="56" width="48" height="16" rx="3" fill="#2F7F76" fillOpacity="0.24" />
      <rect x="240" y="78" width="20" height="14" rx="2" fill="#0B3B36" fillOpacity="0.8" />
    </svg>
  )
}

/** Clean architectural illustration for Fractional & REITs */
export function ReitsIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 112" style={svgBase}>
      <rect width="320" height="112" rx="10" fill="#F2EDE1" />
      {/* Subtle architectural growth curve */}
      <path d="M28 84 C 84 82, 118 64, 166 50 S 246 28, 290 22" fill="none" stroke="#2F7F76" strokeWidth="2.2" strokeDasharray="4 4" strokeOpacity="0.45" />
      {/* Modular fractional asset blocks */}
      <g>
        <rect x="36" y="64" width="46" height="30" rx="5" fill="#D8E8E4" stroke="#0B3B36" strokeOpacity="0.18" strokeWidth="1.3" />
        <rect x="94" y="48" width="46" height="46" rx="5" fill="#5BB7AD" fillOpacity="0.65" stroke="#0B3B36" strokeOpacity="0.18" strokeWidth="1.3" />
        <rect x="152" y="34" width="46" height="60" rx="5" fill="#2F7F76" />
        <rect x="210" y="20" width="54" height="74" rx="6" fill="#0B3B36" />
        {/* Fractional unit highlights inside the main asset */}
        <rect x="220" y="30" width="15" height="15" rx="3" fill="#E3C35A" />
        <rect x="239" y="30" width="15" height="15" rx="3" fill="#2F7F76" />
        <rect x="220" y="49" width="15" height="15" rx="3" fill="#2F7F76" />
        <rect x="239" y="49" width="15" height="15" rx="3" fill="#E3C35A" fillOpacity="0.7" />
        <rect x="220" y="68" width="34" height="14" rx="3" fill="#FFFFFF" fillOpacity="0.16" />
      </g>
      {/* Accent dots */}
      <circle cx="286" cy="22" r="5" fill="#E3C35A" stroke="#0B3B36" strokeWidth="1.6" />
    </svg>
  )
}
