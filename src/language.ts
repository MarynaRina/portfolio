export const languages = ['en', 'uk', 'pl'] as const

export type Language = (typeof languages)[number]

export type Localized = Record<Language, string>

export const l = (en: string, uk: string, pl: string): Localized => ({ en, uk, pl })

export const languageLabels: Record<Language, string> = { en: 'EN', uk: 'UA', pl: 'PL' }

const storageKey = 'portfolio-language'

function parseLanguage(value: string | null | undefined): Language | undefined {
  const primary = value?.toLowerCase().split('-')[0]
  const normalized = primary === 'ua' ? 'uk' : primary
  return languages.find((language) => language === normalized)
}

function readStoredLanguage() {
  try {
    return parseLanguage(window.localStorage.getItem(storageKey))
  } catch {
    return undefined
  }
}

export function storeLanguage(language: Language) {
  try {
    window.localStorage.setItem(storageKey, language)
  } catch {
    return
  }
}

export function detectLanguage(): Language {
  const fromUrl = parseLanguage(new URLSearchParams(window.location.search).get('lang'))
  if (fromUrl) return fromUrl
  const stored = readStoredLanguage()
  if (stored) return stored
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const candidate of candidates) {
    const detected = parseLanguage(candidate)
    if (detected) return detected
  }
  return 'en'
}
