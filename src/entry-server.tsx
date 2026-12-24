import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import type { Locale } from './i18n/locale'

export { mlMeta } from './content/ml'

/** Used at build time only, to prerender each language into dist/. */
export function render(locale: Locale) {
  return renderToString(
    <StrictMode>
      <App locale={locale} />
    </StrictMode>,
  )
}
