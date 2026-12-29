import type { CSSProperties } from 'react'

const svgBase: CSSProperties = { display: 'block', width: '100%', height: 'auto' }

export function PlottedIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 112" style={svgBase}>
      <defs>
        <filter id="ill-shadow-plot" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#062622" floodOpacity="0.1" />
        </filter>
      </defs>
      <rect width="320" height="112" rx="8" fill="#F2EDE1" />
      <path d="M0 78h320M116 0v112M216 0v112" stroke="#FBF9F4" strokeWidth="7" />
      <g filter="url(#ill-shadow-plot)">
        <rect x="20" y="16" width="84" height="50" rx="4" fill="#E3EFEC" />
        <rect x="128" y="16" width="76" height="50" rx="4" fill="#E6C258" fillOpacity="0.52" />
        <rect x="228" y="16" width="72" height="50" rx="4" fill="#FFFFFF" />
      </g>
      <circle cx="136" cy="24" r="2.4" fill="#0A3D37" />
      <circle cx="196" cy="24" r="2.4" fill="#0A3D37" />
      <circle cx="136" cy="58" r="2.4" fill="#0A3D37" />
      <circle cx="196" cy="58" r="2.4" fill="#0A3D37" />
      <circle cx="44" cy="40" r="10" fill="#1B766B" fillOpacity="0.72" />
      <circle cx="64" cy="46" r="7" fill="#5BB7AD" fillOpacity="0.82" />
      <circle cx="256" cy="39" r="9" fill="#1B766B" fillOpacity="0.58" />
      <circle cx="277" cy="48" r="6" fill="#5BB7AD" fillOpacity="0.72" />
      <rect x="20" y="88" width="84" height="12" rx="4" fill="#D9EAE5" />
      <rect x="128" y="88" width="76" height="12" rx="4" fill="#D9EAE5" />
      <rect x="228" y="88" width="72" height="12" rx="4" fill="#D9EAE5" />
    </svg>
  )
}

export function CommercialIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 112" style={svgBase}>
      <defs>
        <filter id="ill-shadow-comm" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#062622" floodOpacity="0.14" />
        </filter>
      </defs>
      <rect width="320" height="112" rx="8" fill="#E9F2EF" />
      <rect x="0" y="92" width="320" height="20" fill="#D9E8E3" />
      <g filter="url(#ill-shadow-comm)">
        <rect x="38" y="34" width="66" height="58" rx="4" fill="#FFFFFF" />
        <rect x="114" y="14" width="92" height="78" rx="4" fill="#0A3D37" />
        <rect x="216" y="46" width="68" height="46" rx="4" fill="#FBF3DB" />
      </g>
      <g stroke="#5BB7AD" strokeWidth="3" strokeLinecap="round">
        <path d="M50 48h42M50 59h42M50 70h42M50 81h24" />
      </g>
      <rect x="122" y="24" width="76" height="5" rx="2" fill="#E6C258" />
      <g fill="#248A6E">
        <rect x="122" y="36" width="22" height="9" rx="2" />
        <rect x="149" y="36" width="22" height="9" rx="2" />
        <rect x="176" y="36" width="22" height="9" rx="2" />
        <rect x="122" y="50" width="22" height="9" rx="2" />
        <rect x="149" y="50" width="22" height="9" rx="2" fill="#E6C258" fillOpacity="0.9" />
        <rect x="176" y="50" width="22" height="9" rx="2" />
        <rect x="122" y="64" width="22" height="9" rx="2" />
        <rect x="149" y="64" width="22" height="9" rx="2" />
        <rect x="176" y="64" width="22" height="9" rx="2" />
      </g>
      <rect x="144" y="78" width="32" height="14" rx="2" fill="#E6C258" />
      <rect x="226" y="56" width="48" height="14" rx="2" fill="#1B766B" fillOpacity="0.22" />
      <rect x="240" y="78" width="20" height="14" rx="2" fill="#0A3D37" fillOpacity="0.82" />
    </svg>
  )
}

export function ReitsIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 112" style={svgBase}>
      <defs>
        <filter id="ill-shadow-reits" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#062622" floodOpacity="0.14" />
        </filter>
      </defs>
      <rect width="320" height="112" rx="8" fill="#F4F0E5" />
      <g stroke="#0A3D37" strokeOpacity="0.08" strokeWidth="1">
        <path d="M24 90h168" />
        <path d="M24 68h168" strokeDasharray="3 4" />
        <path d="M24 46h168" strokeDasharray="3 4" />
      </g>
      <g filter="url(#ill-shadow-reits)">
        <rect x="32" y="64" width="28" height="26" rx="4" fill="#CFE3DE" />
        <rect x="70" y="50" width="28" height="40" rx="4" fill="#68BDB3" />
        <rect x="108" y="36" width="28" height="54" rx="4" fill="#1B766B" />
        <rect x="146" y="22" width="28" height="68" rx="4" fill="#0A3D37" />
      </g>
      <path d="M46 56L84 42L122 28L160 15" fill="none" stroke="#E6C258" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="160" cy="15" r="4" fill="#E6C258" />
      <g transform="translate(248 56)" filter="url(#ill-shadow-reits)">
        <path d="M0 0V-32A32 32 0 1 0 32 0H0Z" fill="#0A3D37" />
        <path d="M0 0L-27.7 16A32 32 0 0 0 32 0H0Z" fill="#1B766B" />
        <path d="M4 -4V-34A30 30 0 0 1 34 -4H4Z" fill="#E6C258" />
        <circle cx="0" cy="0" r="13" fill="#F4F0E5" />
      </g>
    </svg>
  )
}
