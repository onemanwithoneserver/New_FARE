import type { ReactNode } from 'react'
import { darkGold, green, grey } from '../../../../shared/theme'

export const title = 'FARE, your Finishing Academy for Real Estate, is built on three pillars'
export const banner = 'Connecting the people who learn, teach and hire in Real Estate'
export const note = 'Sample situations'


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
    border: 'none',
    itemAlpha: 0.12,
    taglineColor: darkGold,
    textColor: grey,
    samplePadding: '20px 20px 24px',
    sample: (
      <>
        <p className="mt-0 mx-0 mb-[13px] text-[19px] leading-[1.3] font-semibold tracking-[-0.018em] text-[#0A3D37]">Your mentor asks</p>
        <p className="m-0 py-[12px] px-[15px] rounded-[8px] bg-[#F4F0E5] text-[18px] leading-[1.38] font-semibold text-[#0A3D37]">“Where do deals slip for you most?”</p>
        <p className="mt-[13px] mx-0 mb-0 text-[18px] leading-[1.4] font-semibold text-[#0A3D37]">You find the answer together, 1:1.</p>
      </>
    ),
  },
  {
    title: 'Tools',
    tagline: 'Built for implementation',
    description: 'Use what you learn. Practice on your own or with an expert, then carry it into your daily work.',
    items: ['Quizzes', 'Games', 'Mock scenarios', 'Call reviews', 'Sales planner', 'Daily habits'],
    background: '#E3EFEC',
    border: 'none',
    itemAlpha: 0.16,
    taglineColor: green,
    textColor: '#17423D',
    samplePadding: '20px 20px 24px',
    sample: (
      <>
        <p className="mt-0 mx-0 mb-[13px] text-[19px] leading-[1.3] font-semibold tracking-[-0.018em] text-[#0A3D37]">Call review</p>
        <div className="grid gap-[9px]">
          <p className="m-0 py-[12px] px-[15px] rounded-[8px] bg-[#F4F0E5] text-[18px] leading-[1.38] font-semibold text-[#0A3D37]">“I will send the details on WhatsApp.”</p>
          <p className="m-0 py-[13px] px-[15px] rounded-[8px] bg-[#FBF3DB] text-[17px] leading-[1.4] text-[#0A3D37] [border:1px_solid_rgba(150,110,27,0.16)]">
            <strong className="block font-semibold">Your team lead</strong>
            Offer two site visit times before you end the call.
          </p>
        </div>
      </>
    ),
  },
  {
    title: 'Content',
    tagline: 'Every topic, down to the reason',
    description: 'Why a buyer says no. Why results don’t come. Why a rule exists. Know the reason, and you know what to do.',
    items: ['Research', 'Behaviour', 'Decision making', 'Real scenarios', 'Templates', 'Courses'],
    background: '#F4F0E5',
    border: 'none',
    itemAlpha: 0.14,
    taglineColor: darkGold,
    textColor: grey,
    samplePadding: '20px 20px 18px',
    sample: (
      <>
        <p className="mt-0 mx-0 mb-[13px] text-[19px] leading-[1.3] font-semibold tracking-[-0.018em] text-[#0A3D37]">One problem, in depth</p>
        <p className="mt-0 mx-0 mb-[8px] py-[13px] px-[16px] rounded-[8px] rounded-bl-[4px] bg-[#0A3D37] text-[#FFFFFF] text-[18px] leading-[1.38] font-semibold">
          “I work hard. Results don’t come.”
        </p>
        {[
          ['Pattern', 'Strong start, no follow-up.'],
          ['Reason', 'No fixed time for it.'],
          ['Fix', '20 minutes, every morning.'],
        ].map(([label, text], i) => (
          <p key={label} className={`m-0 py-[9px] px-0 grid grid-cols-[72px_minmax(0,1fr)] text-[17px] leading-[1.4] font-semibold text-[#0A3D37] ${(i) ? "[border-top:1px_solid_rgba(11,59,54,.16)]" : ""}`}>
            <span className="font-semibold text-[#966E1B]">{label}</span>
            <span>{text}</span>
          </p>
        ))}
      </>
    ),
  },
]
