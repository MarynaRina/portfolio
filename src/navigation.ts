import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const pages = ['home', 'salon', 'barber', 'cafe'] as const

export type Page = (typeof pages)[number]

export type Anchor = 'work' | 'pricing' | 'process' | 'contact'

type Navigate = (page: Page, anchor?: Anchor) => void

const titles: Record<Page, string> = {
  home: 'Maryna — websites & bots for small businesses',
  salon: 'Lumi Studio — demo',
  barber: 'Oskar Barber — demo',
  cafe: 'Ziarno — demo',
}

function readPage(): Page {
  const value = new URLSearchParams(window.location.search).get('page')
  return pages.find((page) => page === value) ?? 'home'
}

function buildUrl(page: Page) {
  return page === 'home' ? window.location.pathname : `?page=${page}`
}

export function scrollToAnchor(anchor: Anchor) {
  document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
}

export function useNavigation() {
  const [page, setPage] = useState(readPage)
  const [pendingAnchor, setPendingAnchor] = useState<Anchor | null>(null)

  useEffect(() => {
    const onPopState = () => setPage(readPage())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.title = titles[page]
  }, [page])

  useEffect(() => {
    if (!pendingAnchor) return
    document.getElementById(pendingAnchor)?.scrollIntoView({ behavior: 'instant' })
    setPendingAnchor(null)
  }, [pendingAnchor])

  const go = useCallback<Navigate>((next, anchor) => {
    window.history.pushState(null, '', buildUrl(next))
    setPage(next)
    if (anchor) setPendingAnchor(anchor)
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return { page, go }
}

export const NavigationContext = createContext<Navigate>(() => undefined)

export const useGo = () => useContext(NavigationContext)
