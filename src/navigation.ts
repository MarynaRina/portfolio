import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { languages, type Language, type Localized } from './i18n'

const pages = ['home', 'salon', 'barber', 'cafe'] as const

export type Page = (typeof pages)[number]

export type Anchor = 'demos' | 'prices' | 'contact'

type Location = { page: Page; language: Language }

const titles: Record<Page, Localized> = {
  home: { uk: 'Марина — сайти та боти', pl: 'Maryna — strony i boty' },
  salon: { uk: 'Lumi Studio — демо', pl: 'Lumi Studio — demo' },
  barber: { uk: 'Oskar Barber — демо', pl: 'Oskar Barber — demo' },
  cafe: { uk: 'Ziarno — демо', pl: 'Ziarno — demo' },
}

function readLocation(): Location {
  const params = new URLSearchParams(window.location.search)
  const page = pages.find((value) => value === params.get('page')) ?? 'home'
  const language =
    languages.find((value) => value === params.get('lang')) ??
    (navigator.language.startsWith('pl') ? 'pl' : 'uk')
  return { page, language }
}

function buildQuery({ page, language }: Location) {
  return `?${new URLSearchParams({ page, lang: language })}`
}

export function scrollToAnchor(anchor: Anchor) {
  document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
}

export function useNavigation() {
  const [location, setLocation] = useState(readLocation)
  const [pendingAnchor, setPendingAnchor] = useState<Anchor | null>(null)

  useEffect(() => {
    const onPopState = () => setLocation(readLocation())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.title = titles[location.page][location.language]
    document.documentElement.lang = location.language
  }, [location])

  useEffect(() => {
    if (!pendingAnchor) return
    document.getElementById(pendingAnchor)?.scrollIntoView()
    setPendingAnchor(null)
  }, [pendingAnchor])

  const go = useCallback(
    (page: Page, anchor?: Anchor) => {
      const next = { page, language: location.language }
      window.history.pushState(null, '', buildQuery(next))
      setLocation(next)
      if (anchor) setPendingAnchor(anchor)
      else window.scrollTo(0, 0)
    },
    [location.language],
  )

  const setLanguage = useCallback(
    (language: Language) => {
      const next = { page: location.page, language }
      window.history.replaceState(null, '', buildQuery(next))
      setLocation(next)
    },
    [location.page],
  )

  return { ...location, go, setLanguage }
}

type AppContextValue = {
  language: Language
  go: (page: Page, anchor?: Anchor) => void
  setLanguage: (language: Language) => void
}

export const AppContext = createContext<AppContextValue>({
  language: 'uk',
  go: () => undefined,
  setLanguage: () => undefined,
})

export function useApp() {
  const context = useContext(AppContext)
  return { ...context, t: (value: Localized) => value[context.language] }
}
