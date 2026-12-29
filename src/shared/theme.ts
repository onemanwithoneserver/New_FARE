import type { CSSProperties } from 'react'

export const SITE = 'https://fare.training'
export const WHATSAPP_CALL = 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20want%20to%20book%20a%20call.'

export const green = '#0A3D37'
export const greenDeep = '#062622'
export const greenSoft = '#12544C'
export const teal = '#1B766B'
export const gold = '#E6C258'
export const goldSoft = '#F4DC8B'
export const darkGold = '#966E1B'
export const grey = '#3F484A'
export const canvas = '#FBF9F4'
export const sageMist = '#EBF3F0'
export const sandMist = '#F4F0E5'
export const heroGradient = 'linear-gradient(135deg, #062622 0%, #0A3D37 52%, #11524A 100%)'
export const tight = '-0.018em'
export const EASE = [0.22, 1, 0.36, 1] as const

export const line = (alpha: number) => `1px solid rgba(10,61,55,${alpha})`
export const ring = (alpha: number) => `inset 0 0 0 1px rgba(10,61,55,${alpha})`
export const hairlineShadow = '0 4px 12px -4px rgba(6,38,34,0.06), 0 22px 42px -20px rgba(6,38,34,0.18)'
export const cardShadow = '0 2px 6px -2px rgba(6,38,34,0.05), 0 12px 26px -18px rgba(6,38,34,0.13)'

export const sectionStyle: CSSProperties = { padding: 'clamp(56px, 5.2cqw, 84px) clamp(20px, 3.4cqw, 48px) 0' }
export const wrap: CSSProperties = { maxWidth: 1296, margin: '0 auto', boxSizing: 'border-box' }
export const bareList: CSSProperties = { margin: 0, padding: 0 }
export const panel: CSSProperties = {
  borderRadius: 8,
  border: '1px solid rgba(10,61,55,0.09)',
  padding: '24px 22px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 16,
}

const heading: CSSProperties = { margin: 0, color: green, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }
export const h2: CSSProperties = { ...heading, fontSize: 'clamp(28px, 2.95cqw, 42px)', lineHeight: 1.1, letterSpacing: '-0.022em' }
export const h3: CSSProperties = { ...heading, fontSize: 'clamp(24px, 2cqw, 29px)', lineHeight: 1.18 }
export const h3Small: CSSProperties = { ...heading, fontSize: 'clamp(20px, 1.65cqw, 23px)', lineHeight: 1.22 }
export const lead: CSSProperties = { margin: '12px 0 0', fontSize: 'clamp(18px, 1.45cqw, 20px)', lineHeight: 1.56, color: grey, textWrap: 'pretty' }
export const body: CSSProperties = { fontSize: 17.5, lineHeight: 1.58, color: grey, textWrap: 'pretty' }

export const textLink = (color: string, fontSize = 18): CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  minHeight: 44,
  color,
  fontSize,
  lineHeight: 1.35,
  fontWeight: 600,
  textUnderlineOffset: 5,
  textDecorationThickness: 1.75,
})
