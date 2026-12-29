import type { CSSProperties } from 'react'

export const SITE = 'https://fare.training'
export const WHATSAPP_CALL = 'https://wa.me/919502537979?text=Hi%20FARE%2C%20I%20want%20to%20book%20a%20call.'

export const green = '#0B3B36'
export const greenDeep = '#072A26'
export const greenSoft = '#134E47'
export const teal = '#1F7A70'
export const gold = '#E3C35A'
export const darkGold = '#8A6620'
export const grey = '#4A4C55'
export const canvas = '#FBFAF6'
export const tight = '-0.015em'
export const EASE = [0.22, 1, 0.36, 1] as const

export const line = (alpha: number) => `1px solid rgba(11,59,54,${alpha})`
export const ring = (alpha: number) => `inset 0 0 0 1px rgba(11,59,54,${alpha})`
export const hairlineShadow = '0 1px 2px rgba(11,59,54,0.03), 0 8px 24px -18px rgba(11,59,54,0.12)'

export const sectionStyle: CSSProperties = { padding: 'clamp(56px, 5.2cqw, 82px) clamp(20px, 3.4cqw, 48px) 0' }
export const wrap: CSSProperties = { maxWidth: 1296, margin: '0 auto', boxSizing: 'border-box' }
export const bareList: CSSProperties = { margin: 0, padding: 0 }
export const panel: CSSProperties = {
  borderRadius: 16,
  padding: '24px 22px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 16,
}

const heading: CSSProperties = { margin: 0, color: green, fontWeight: 600, letterSpacing: tight, textWrap: 'balance' }
export const h2: CSSProperties = { ...heading, fontSize: 'clamp(28px, 2.95cqw, 42px)', lineHeight: 1.1, letterSpacing: '-0.02em' }
export const h3: CSSProperties = { ...heading, fontSize: 'clamp(24px, 2cqw, 29px)', lineHeight: 1.18 }
export const h3Small: CSSProperties = { ...heading, fontSize: 'clamp(20px, 1.65cqw, 23px)', lineHeight: 1.22 }
export const lead: CSSProperties = { margin: '12px 0 0', fontSize: 'clamp(18px, 1.45cqw, 20px)', lineHeight: 1.55, color: grey, textWrap: 'pretty' }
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
