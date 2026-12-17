export const languages = ['uk', 'pl'] as const

export type Language = (typeof languages)[number]

export type Localized = Record<Language, string>

export const l = (uk: string, pl: string): Localized => ({ uk, pl })

export const languageLabels: Record<Language, string> = { uk: 'UA', pl: 'PL' }
