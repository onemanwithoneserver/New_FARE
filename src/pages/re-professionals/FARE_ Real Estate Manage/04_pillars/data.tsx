import type { CSSProperties, ReactNode } from 'react'
import { darkGold, green, grey, tight } from '../../../../shared/theme'

export const title = 'FARE, your Finishing Academy for Real Estate, is built on three pillars'
export const banner = 'Connecting the people who learn, teach and hire in Real Estate'
export const note = 'Sample situations'

const sampleTitle: CSSProperties = { margin: '0 0 13px', fontSize: 19, lineHeight: 1.3, fontWeight: 600, letterSpacing: tight, color: green }
const bubble: CSSProperties = { margin: 0, padding: '12px 15px', borderRadius: 8, background: '#F4F0E5', fontSize: 18, lineHeight: 1.38, fontWeight: 600, color: green }
const factRow: CSSProperties = { margin: 0, padding: '9px 0', display: 'grid', gridTemplateColumns: '72px minmax(0, 1fr)', fontSize: 17, lineHeight: 1.4, fontWeight: 600, color: green }

interface Pillar {
  title: string
  tagline: string
  description: string
  items: string[]
  background: string
  border: string
  itemAlpha: number
  taglineColor: string
  textColor: string
  samplePadding: string
  sample: ReactNode
}

export const pillars: Pillar[] = [
  {
    title: 'Experts',
    tagline: 'Proven trainers, coaches and subject matter experts',
    description: 'They have done the work, across many areas of Real Estate. Meet them in webinars and 1:1 mentoring.',
    items: ['Sales', 'Digital marketing', 'Legal', 'Approvals', 'Finance', 'Vastu'],
    background: '#EBF3F0',
    border: '0 14px 32px -22px rgba(6,38,34,0.14)',
    itemAlpha: 0.12,
    taglineColor: darkGold,
    textColor: grey,
    samplePadding: '20px 20px 24px',
    sample: (
      <>
        <p style={sampleTitle}>Your mentor asks</p>
        <p style={bubble}>â€œWhere do deals slip for you most?â€</p>
        <p style={{ margin: '13px 0 0', fontSize: 18, lineHeight: 1.4, fontWeight: 600, color: green }}>You find the answer together, 1:1.</p>
      </>
    ),
  },
  {
    title: 'Tools',
    tagline: 'Built for implementation',
    description: 'Use what you learn. Practice on your own or with an expert, then carry it into your daily work.',
    items: ['Quizzes', 'Games', 'Mock scenarios', 'Call reviews', 'Sales planner', 'Daily habits'],
    background: '#E3EFEC',
    border: '0 14px 32px -22px rgba(6,38,34,0.14)',
    itemAlpha: 0.16,
    taglineColor: green,
    textColor: '#17423D',
    samplePadding: '20px 20px 24px',
    sample: (
      <>
        <p style={sampleTitle}>Call review</p>
        <div style={{ display: 'grid', gap: 9 }}>
          <p style={bubble}>â€œI will send the details on WhatsApp.â€</p>
          <p style={{ margin: 0, padding: '13px 15px', borderRadius: 8, background: '#FBF3DB', fontSize: 17, lineHeight: 1.4, color: green, boxShadow: '0 4px 14px -8px rgba(150,110,27,0.16)' }}>
            <strong style={{ display: 'block', fontWeight: 600 }}>Your team lead</strong>
            Offer two site visit times before you end the call.
          </p>
        </div>
      </>
    ),
  },
  {
    title: 'Content',
    tagline: 'Every topic, down to the reason',
    description: 'Why a buyer says no. Why results donâ€™t come. Why a rule exists. Know the reason, and you know what to do.',
    items: ['Research', 'Behaviour', 'Decision making', 'Real scenarios', 'Templates', 'Courses'],
    background: '#F4F0E5',
    border: '0 14px 32px -22px rgba(6,38,34,0.14)',
    itemAlpha: 0.14,
    taglineColor: darkGold,
    textColor: grey,
    samplePadding: '20px 20px 18px',
    sample: (
      <>
        <p style={sampleTitle}>One problem, in depth</p>
        <p style={{ margin: '0 0 8px', padding: '13px 16px', borderRadius: '8px 8px 8px 4px', background: green, color: '#FFFFFF', fontSize: 18, lineHeight: 1.38, fontWeight: 600 }}>
          â€œI work hard. Results donâ€™t come.â€
        </p>
        {[
          ['Pattern', 'Strong start, no follow-up.'],
          ['Reason', 'No fixed time for it.'],
          ['Fix', '20 minutes, every morning.'],
        ].map(([label, text], i) => (
          <p key={label} style={{ ...factRow, borderTop: i ? '1px solid rgba(11,59,54,.16)' : undefined }}>
            <span style={{ fontWeight: 600, color: darkGold }}>{label}</span>
            <span>{text}</span>
          </p>
        ))}
      </>
    ),
  },
]
