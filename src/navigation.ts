import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { detectLanguage, l, storeLanguage, type Language, type Localized } from './language'

const pages = ['home', 'salon', 'barber', 'cafe'] as const

export type Page = (typeof pages)[number]

export type Anchor = 'work' | 'pricing' | 'process' | 'contact'

type Navigate = (page: Page, anchor?: Anchor) => void

const homeTitle = l(
  'Maryna — websites & bots for small businesses',
  'Марина — сайти та боти для малого бізнесу',
  'Maryna — strony i boty dla małych firm',
)

const homeDescription = l(
  'Websites, booking bots and mobile apps for salons, barbershops, cafés and other small businesses.',
  'Сайти, боти для запису та мобільні застосунки для салонів, барбершопів, кав’ярень та інших невеликих бізнесів.',
  'Strony, boty do rezerwacji i aplikacje mobilne dla salonów, barberów, kawiarni i innych małych firm.',
)

const demoTitles: Record<Exclude<Page, 'home'>, string> = {
  salon: 'Lumi Studio — demo',
  barber: 'Oskar Barber — demo',
  cafe: 'Ziarno — demo',
}

function readPage(): Page {
  const value = new URLSearchParams(window.location.search).get('page')
  return pages.find((page) => page === value) ?? 'home'
}

function buildUrl(page: Page, language: Language) {
  const params = new URLSearchParams()
  if (page !== 'home') params.set('page', page)
  params.set('lang', language)
  return `?${params}`
}

export function scrollToAnchor(anchor: Anchor) {
  document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
}

export function useNavigation() {
  const [page, setPage] = useState(readPage)
  const [language, setLanguageState] = useState(detectLanguage)
  const [pendingAnchor, setPendingAnchor] = useState<Anchor | null>(null)

  useEffect(() => {
    const onPopState = () => {
      setPage(readPage())
      setLanguageState(detectLanguage())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.title = page === 'home' ? homeTitle[language] : demoTitles[page]
    document.documentElement.lang = language
    document.querySelector('meta[name="description"]')?.setAttribute('content', homeDescription[language])
  }, [page, language])

  useEffect(() => {
    if (!pendingAnchor) return
    document.getElementById(pendingAnchor)?.scrollIntoView({ behavior: 'instant' })
    setPendingAnchor(null)
  }, [pendingAnchor])

  const go = useCallback<Navigate>(
    (next, anchor) => {
      window.history.pushState(null, '', buildUrl(next, language))
      setPage(next)
      if (anchor) setPendingAnchor(anchor)
      else window.scrollTo({ top: 0, behavior: 'instant' })
    },
    [language],
  )

  const setLanguage = useCallback(
    (next: Language) => {
      storeLanguage(next)
      window.history.replaceState(null, '', buildUrl(page, next))
      setLanguageState(next)
    },
    [page],
  )

  return { page, language, go, setLanguage }
}

type AppContextValue = {
  go: Navigate
  language: Language
  setLanguage: (language: Language) => void
}

export const AppContext = createContext<AppContextValue>({
  go: () => undefined,
  language: 'en',
  setLanguage: () => undefined,
})

export function useApp() {
  const { go, language, setLanguage } = useContext(AppContext)
  const t = (value: Localized) => value[language]
  return { go, language, setLanguage, t }
}
