import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-sans-malayalam'
import '@fontsource-variable/noto-serif-malayalam'
import './index.css'
import App from './App'
import { mlMeta } from './content/ml'
import { localeFromPath } from './i18n/locale'

const locale = localeFromPath(window.location.pathname)

// Prerendered pages already carry these; the dev server serves index.html for every URL.
if (locale === 'ml') {
  document.documentElement.lang = 'ml'
  document.title = mlMeta.title
}

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App locale={locale} />
  </StrictMode>
)

// Production builds are prerendered (see scripts/prerender.mjs), so hydrate
// when markup is present; in dev the root is empty and we render normally.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
