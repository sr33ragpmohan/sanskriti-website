// Injects server-rendered markup into dist/index.html (Malayalam, the default)
// and dist/en/index.html (English) so the page content,
// headings and hero image are in the HTML for search engines, social previews
// and a fast first paint. Runs after `vite build` and `vite build --ssr`
// (see the `build` script in package.json). Build time only — nothing is
// server-rendered at runtime; the deployed site is the static `dist/` folder.
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const templatePath = new URL('../dist/index.html', import.meta.url)
const serverEntry = new URL('../dist-ssr/entry-server.js', import.meta.url)

if (!existsSync(serverEntry)) {
  throw new Error(
    `Prerender needs ${fileURLToPath(serverEntry)}, produced by ` +
      '`vite build --ssr src/entry-server.tsx --outDir dist-ssr`. Run `npm run build` rather than `vite build` alone. ' +
      'If a Vite plugin (for example @cloudflare/vite-plugin added by automatic deploy configuration) changed the ' +
      'build output, remove it: this site deploys as static assets via wrangler.jsonc.',
  )
}

const template = await readFile(templatePath, 'utf8')
const { render, mlMeta } = await import(serverEntry.href)

if (!template.includes('<!--app-html-->')) {
  throw new Error('Prerender placeholder <!--app-html--> not found in dist/index.html')
}

/** Replaces exactly one match, so a change to index.html cannot silently leave English text on the Malayalam page. */
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Prerender: ${pattern} not found in dist/index.html`)
  return html.replace(pattern, (_, before, after) => before + value + after)
}

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const mlUrl = 'https://sanskritieventplanners.online/'

// index.html carries the English text; the Malayalam page swaps in its own.
let mlTemplate = template
for (const [pattern, value] of [
  [/(<html lang=")[^"]*(")/, 'ml'],
  [/(<title>)[^<]*(<\/title>)/, escape(mlMeta.title)],
  [/(<meta\s+name="description"\s+content=")[^"]*(")/, escape(mlMeta.description)],
  [/(<link rel="canonical" href=")[^"]*(")/, mlUrl],
  [/(<meta\s+property="og:locale"\s+content=")[^"]*(")/, 'ml_IN'],
  [/(<meta\s+property="og:title"\s+content=")[^"]*(")/, escape(mlMeta.ogTitle)],
  [/(<meta\s+property="og:description"\s+content=")[^"]*(")/, escape(mlMeta.ogDescription)],
  [/(<meta\s+property="og:url"\s+content=")[^"]*(")/, mlUrl],
]) {
  mlTemplate = swap(mlTemplate, pattern, value)
}

await writeFile(templatePath, mlTemplate.replace('<!--app-html-->', () => render('ml')))
await mkdir(new URL('../dist/en/', import.meta.url), { recursive: true })
await writeFile(new URL('../dist/en/index.html', import.meta.url), template.replace('<!--app-html-->', () => render('en')))
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true })

console.log('Prerendered dist/index.html and dist/en/index.html')
