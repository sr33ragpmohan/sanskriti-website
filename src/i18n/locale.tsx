import { createContext, useContext, type ReactNode } from 'react'
import { en, type AccentTitle, type SiteCopy } from '../content/en'
import { ml } from '../content/ml'

export type Locale = 'en' | 'ml'

/** Malayalam is the default language. Each language has its own URL, so pages can be shared, bookmarked and indexed separately. */
export const localePaths: Record<Locale, string> = { ml: '/', en: '/en/' }

const copies: Record<Locale, SiteCopy> = { en, ml }

export function localeFromPath(pathname: string): Locale {
  return /^\/en(\/|$)/.test(pathname) ? 'en' : 'ml'
}

const LocaleContext = createContext<Locale>('ml')

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}

/** All page text in the current language. */
export function useCopy(): SiteCopy {
  return copies[useLocale()]
}

/** Renders a two-part heading with its accent. */
export function Accented({ title }: { title: AccentTitle }) {
  return (
    <>
      {title.lead} <em>{title.accent}</em>
    </>
  )
}
