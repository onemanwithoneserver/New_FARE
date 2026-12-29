export type CardArtKind =
  | 'new-launch'
  | 'villas'
  | 'apartments'
  | 'reels'
  | 'farmland'
  | 'plots-map'
  | 'chat'
  | 'legal-doc'
  | 'recap-badge'
  | 'location-pin'
  | 'advanced-chart'
  | 'funnel-game'
  | 'team-pulse'

export function CardArt({ kind }: { kind: CardArtKind }) {
  switch (kind) {
    case 'new-launch':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#0A3D37" />
          <circle cx="318" cy="48" r="22" fill="#E6C258" />
          <path d="M0 132H400V190H0z" fill="#0F5A52" />
          <path d="M178 132h44l70 58H108z" fill="#D3E6E1" opacity=".55" />
          <path d="M200 142v10M200 164v14" stroke="#FFF" strokeWidth="4" />
          <g fill="#ECE5D3">
            <rect x="138" y="62" width="18" height="72" />
            <rect x="244" y="62" width="18" height="72" />
            <path d="M128 66c22-26 122-26 144 0v12c-28-20-116-20-144 0z" />
          </g>
          <rect x="172" y="56" width="56" height="15" rx="2" fill="#E6C258" />
          <g fill="#5BB7AD">
            <circle cx="66" cy="124" r="15" />
            <circle cx="98" cy="126" r="12" />
            <circle cx="302" cy="126" r="12" />
            <circle cx="334" cy="124" r="15" />
          </g>
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'villas':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#5BB7AD" />
          <path d="M0 150H400V190H0z" fill="#17423D" opacity=".55" />
          <g>
            <path d="M112 82l66-38 66 38v68H112z" fill="#FFFFFF" />
            <path d="M102 86l76-46 76 46-7 11-69-41-69 41z" fill="#0A3D37" />
            <rect x="232" y="78" width="72" height="72" fill="#ECE5D3" />
            <rect x="226" y="70" width="84" height="10" fill="#0A3D37" />
            <rect x="164" y="108" width="28" height="42" fill="#0A3D37" />
            <rect x="130" y="102" width="22" height="22" fill="#E6C258" />
            <rect x="204" y="102" width="20" height="22" fill="#E6C258" />
            <rect x="250" y="94" width="38" height="24" fill="#E6C258" />
          </g>
          <g fill="#0F5A52">
            <circle cx="72" cy="132" r="19" />
            <circle cx="338" cy="130" r="21" />
          </g>
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'apartments':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#D3E6E1" />
          <path d="M0 162H400V190H0z" fill="#5BB7AD" />
          <rect x="96" y="58" width="62" height="104" fill="#0A3D37" />
          <rect x="168" y="28" width="66" height="134" fill="#0F5A52" />
          <rect x="244" y="74" width="62" height="88" fill="#0A3D37" />
          {[107, 124, 141].flatMap((x) =>
            [70, 90, 110, 130].map((y) => <rect key={`l-${x}-${y}`} x={x} y={y} width="9" height="11" rx="1.5" fill="#E6C258" />),
          )}
          {[180, 197, 214].flatMap((x) =>
            [42, 62, 82, 102, 122].map((y) => <rect key={`m-${x}-${y}`} x={x} y={y} width="9" height="11" rx="1.5" fill="#ECE5D3" />),
          )}
          {[255, 272, 289].flatMap((x) =>
            [86, 106, 126].map((y) => <rect key={`r-${x}-${y}`} x={x} y={y} width="9" height="11" rx="1.5" fill="#E6C258" />),
          )}
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'reels':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#ECE5D3" />
          <rect x="156" y="18" width="88" height="156" rx="13" fill="#0A3D37" />
          <rect x="163" y="27" width="74" height="138" rx="7" fill="#5BB7AD" />
          <path d="M163 128l26-22 22 16 26-26v69h-74z" fill="#0F5A52" />
          <circle cx="200" cy="88" r="21" fill="#FFFFFF" />
          <path d="M194 78l16 10-16 10z" fill="#0A3D37" />
          <g fill="none" stroke="#E6C258" strokeWidth="6" strokeLinecap="round">
            <path d="M126 66c-14 16-14 44 0 60M274 66c14 16 14 44 0 60" />
          </g>
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'farmland':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#D3E6E1" />
          <circle cx="312" cy="50" r="22" fill="#E6C258" />
          <path d="M0 112c90-34 160-26 240-6s120 8 160-6v90H0z" fill="#5BB7AD" />
          <path d="M0 146c120-28 260-20 400 0v44H0z" fill="#0F5A52" />
          <g stroke="#96D3CC" strokeWidth="3" opacity=".7">
            <path d="M40 190l60-46M120 190l36-48M200 190v-50M280 190l-34-48M360 190l-58-46" />
          </g>
          <g>
            <path d="M116 116V84" stroke="#0A3D37" strokeWidth="7" />
            <circle cx="116" cy="70" r="24" fill="#0A3D37" />
            <circle cx="138" cy="82" r="15" fill="#0A3D37" />
          </g>
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'plots-map':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#0F5A52" />
          <g fill="#D3E6E1">
            {[26, 76, 126, 176, 242, 292, 342].flatMap((x, xi) =>
              [14, 52, 112, 150].map((y, yi) => (
                <rect key={`p-${x}-${y}`} x={x} y={y} width="40" height="32" rx="2" opacity={(xi + yi) % 3 === 0 ? 0.5 : 0.95} />
              )),
            )}
          </g>
          <path d="M0 98H400" stroke="#E6C258" strokeWidth="3" strokeDasharray="12 10" />
          <path d="M200 84c-12-15-17-23-17-31a17 17 0 0 1 34 0c0 8-5 16-17 31z" fill="#E6C258" />
          <circle cx="200" cy="53" r="6" fill="#0A3D37" />
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'chat':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#E6C258" />
          <rect x="92" y="46" width="118" height="52" rx="14" fill="#FFFFFF" />
          <path d="M112 96v20l22-20z" fill="#FFFFFF" />
          <g stroke="#0A3D37" strokeWidth="6" strokeLinecap="round">
            <path d="M112 64h76M112 80h48" />
          </g>
          <rect x="196" y="100" width="112" height="46" rx="14" fill="#0A3D37" />
          <path d="M286 144v18l-20-18z" fill="#0A3D37" />
          <path d="M216 123h70" stroke="#E6C258" strokeWidth="6" strokeLinecap="round" />
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'legal-doc':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#96D3CC" />
          <rect x="146" y="24" width="112" height="146" rx="7" fill="#FFFFFF" />
          <g stroke="#0A3D37" strokeWidth="5" strokeLinecap="round" opacity=".75">
            <path d="M166 52h50M166 72h72M166 90h72M166 108h44" />
          </g>
          <circle cx="236" cy="138" r="22" fill="#E6C258" />
          <path d="M226 138l7 8 14-15" fill="none" stroke="#0A3D37" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'recap-badge':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#0A3D37" />
          <g stroke="#8FC7BE" strokeOpacity=".25">
            <path d="M0 60H400M0 130H400M90 0V190M310 0V190" />
          </g>
          <path d="M172 20l20 62M228 20l-20 62" stroke="#5BB7AD" strokeWidth="20" />
          <circle cx="200" cy="112" r="46" fill="#E6C258" />
          <circle cx="200" cy="112" r="34" fill="none" stroke="#0A3D37" strokeWidth="3" />
          <path d="M200 92l6.5 13 14.5 2-10.5 10.2 2.5 14.3-13-6.8-13 6.8 2.5-14.3-10.5-10.2 14.5-2z" fill="#0A3D37" />
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'location-pin':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#5BB7AD" />
          <g stroke="#FFFFFF" strokeOpacity=".5" fill="none">
            <path d="M-10 150C90 100 160 160 240 110S330 40 410 50" strokeWidth="16" />
            <path d="M90 -10C130 60 120 120 150 200" strokeWidth="10" />
          </g>
          <path d="M200 142c-26-32-37-50-37-67a37 37 0 0 1 74 0c0 17-11 35-37 67z" fill="#0A3D37" />
          <circle cx="200" cy="74" r="14" fill="#E6C258" />
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'advanced-chart':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#E6F1EE" />
          <g stroke="#0A3D37" strokeOpacity="0.09" strokeWidth="1.5">
            <path d="M76 62H324" strokeDasharray="4 6" />
            <path d="M76 108H324" strokeDasharray="4 6" />
          </g>
          <rect x="96" y="112" width="42" height="46" rx="4" fill="#6BBFB5" />
          <rect x="152" y="88" width="42" height="70" rx="4" fill="#1B766B" />
          <rect x="208" y="64" width="42" height="94" rx="4" fill="#12544C" />
          <rect x="264" y="40" width="42" height="118" rx="4" fill="#0A3D37" />
          <path d="M76 158H324" stroke="#0A3D37" strokeOpacity="0.34" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M117 96L173 70L229 48L285 26" fill="none" stroke="#E6C258" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="117" cy="96" r="4.5" fill="#E6C258" />
          <circle cx="173" cy="70" r="4.5" fill="#E6C258" />
          <circle cx="229" cy="48" r="4.5" fill="#E6C258" />
          <circle cx="285" cy="26" r="5.5" fill="#E6C258" stroke="#0A3D37" strokeWidth="2" />
        </svg>
      )
    case 'funnel-game':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#ECE5D3" />
          <g>
            <rect x="96" y="24" width="208" height="28" rx="6" fill="#0A3D37" />
            <rect x="122" y="60" width="156" height="28" rx="6" fill="#0F5A52" />
            <rect x="150" y="96" width="100" height="28" rx="6" fill="#5BB7AD" />
            <rect x="176" y="132" width="48" height="28" rx="6" fill="#E6C258" />
          </g>
          <g fill="none" stroke="#966E1B" strokeWidth="5" strokeLinecap="round">
            <path d="M264 110h34M288 100l10 10-10 10" />
          </g>
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
    case 'team-pulse':
      return (
        <svg aria-hidden="true" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full block">
          <rect width="400" height="190" fill="#96D3CC" />
          <g transform="translate(120 100)">
            <circle r="19" cy="-20" fill="#0F5A52" />
            <path d="M-32 34c2-28 14-42 32-42s30 14 32 42z" fill="#0F5A52" />
          </g>
          <g transform="translate(280 100)">
            <circle r="19" cy="-20" fill="#0F5A52" />
            <path d="M-32 34c2-28 14-42 32-42s30 14 32 42z" fill="#0F5A52" />
          </g>
          <g transform="translate(200 118)">
            <circle r="19" cy="-20" fill="#0A3D37" />
            <path d="M-32 34c2-28 14-42 32-42s30 14 32 42z" fill="#0A3D37" />
          </g>
          <path d="M190 128l8 8 15-16" fill="none" stroke="#E6C258" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect width="400" height="190" fill="#FFFFFF" opacity=".32" />
        </svg>
      )
  }
}
