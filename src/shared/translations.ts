import { dictCompaniesTrainers } from './locales/dictCompaniesTrainers'
import { dictCore, type TranslationPair } from './locales/dictCore'
import { dictHome } from './locales/dictHome'
import { dictProfessionals } from './locales/dictProfessionals'

export type LanguageCode = 'en' | 'te' | 'hi'

export function normalizeTranslationKey(input: string): string {
  return input
    .replace(/\u00A0/g, ' ')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

const rawEntries: Record<string, TranslationPair> = {
  ...dictCore,
  ...dictHome,
  ...dictProfessionals,
  ...dictCompaniesTrainers,
}

const normalizedMap = new Map<string, TranslationPair>()
const lowerMap = new Map<string, TranslationPair>()

for (const [key, pair] of Object.entries(rawEntries)) {
  const nk = normalizeTranslationKey(key)
  normalizedMap.set(nk, pair)
  lowerMap.set(nk.toLowerCase(), pair)
}

function translateDynamicPattern(norm: string, idx: 0 | 1): string | null {
  const minMatch = /^(\d+)\s+min$/.exec(norm)
  if (minMatch) {
    return idx === 0 ? `${minMatch[1]} నిమి` : `${minMatch[1]} मि`
  }

  const ofTotalMatch = /^of\s+(\d+)$/.exec(norm)
  if (ofTotalMatch) {
    return idx === 0 ? `${ofTotalMatch[1]} లో` : `${ofTotalMatch[1]} में से`
  }

  const areasCountMatch = /^(\d+)\s+areas$/i.exec(norm)
  if (areasCountMatch) {
    return idx === 0 ? `${areasCountMatch[1]} రంగాలు` : `${areasCountMatch[1]} क्षेत्र`
  }

  const moreCountMatch = /^\+(\d+)\s+more$/i.exec(norm)
  if (moreCountMatch) {
    return idx === 0 ? `+${moreCountMatch[1]} మరిన్ని` : `+${moreCountMatch[1]} और`
  }

  const viewsMatch = /^(\d+)\s+views$/.exec(norm)
  if (viewsMatch) {
    return idx === 0 ? `${viewsMatch[1]} వ్యూలు` : `${viewsMatch[1]} व्यू`
  }

  const helpMatch = /^(What helps:\s*)(.+)$/i.exec(norm)
  if (helpMatch) {
    const prefixPair = normalizedMap.get('What helps:')
    const restPair = lowerMap.get(helpMatch[2].trim().toLowerCase())
    if (prefixPair && restPair) {
      return `${prefixPair[idx]} ${restPair[idx]}`
    }
  }

  const desktopViewMatch = /^(Desktop|Tablet|Mobile)\s+View$/.exec(norm)
  if (desktopViewMatch) {
    const devicePair = normalizedMap.get(desktopViewMatch[1])
    if (devicePair) {
      return idx === 0 ? `${devicePair[0]} వ్యూ` : `${devicePair[1]} व्यू`
    }
  }

  const previewMatch = /^(desktop|tablet|mobile)\s+preview$/i.exec(norm)
  if (previewMatch) {
    const cap = previewMatch[1].charAt(0).toUpperCase() + previewMatch[1].slice(1).toLowerCase()
    const devicePair = normalizedMap.get(cap)
    if (devicePair) {
      return idx === 0 ? `${devicePair[0]} ప్రివ్యూ` : `${devicePair[1]} प्रीव्यू`
    }
  }

  return null
}

export function translateText(raw: string, language: LanguageCode): string {
  if (language === 'en') return raw
  const norm = normalizeTranslationKey(raw)
  if (!norm || !/[a-zA-Z]/.test(norm)) return raw
  const idx: 0 | 1 = language === 'te' ? 0 : 1

  const pair = normalizedMap.get(norm) ?? lowerMap.get(norm.toLowerCase())
  const translated = pair ? pair[idx] : translateDynamicPattern(norm, idx)
  if (!translated) return raw

  const leading = /^\s*/.exec(raw)?.[0] ?? ''
  const trailing = /\s*$/.exec(raw)?.[0] ?? ''
  return `${leading}${translated}${trailing}`
}
