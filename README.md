# Sanskriti — Wedding Planners & Event Organizers

Single-page website for **sanskritieventplanners.online** (Trivandrum, Kerala).

React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · Framer Motion (LazyMotion) · Lucide icons · self-hosted fonts (Cormorant Garamond + Manrope).

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck → client build → SSR build → prerender into dist/index.html and dist/en/index.html
npm run preview    # serve the production build
```

`dist/` is a static site — deploy it to any static host (Netlify, Vercel, Cloudflare Pages, S3, cPanel).

## Where to edit things

| What | File |
| --- | --- |
| Phone numbers, WhatsApp number, email, domain, logo path | `src/config/site.ts` |
| Colours, fonts, easing (brand tokens) | `src/index.css` (`@theme`) |
| **All images** (hero, about, CTA, gallery) | `src/content/images.ts` |
| Services (title, description, icon) | `src/content/services.ts` |
| About copy + principles | `src/content/about.ts` |
| Approach steps | `src/content/approach.ts` |
| Navigation links | `src/content/navigation.ts` |
| Headings, buttons, form labels (English) | `src/content/en.ts` |
| **All Malayalam text**, including its SEO title/description | `src/content/ml.ts` |
| Enquiry form event types | `src/content/enquiry.ts` |
| English SEO title/description, Open Graph, JSON-LD | `index.html` |

Contact details also appear in `index.html` (JSON-LD + `<noscript>`) — update both when they change.

## Languages

Malayalam is the default, served at `/`; English is at `/en/`. The button in the header links between them.
The old `/ml/` address redirects to `/` (`public/_redirects`).
When English text changes, update the matching entry in `src/content/ml.ts`. Image descriptions
have a Malayalam `altMl` beside `alt` in `src/content/images.ts`.

## Photographs

The hero is a stock photograph (Unsplash). Every other image is Sanskriti's own, in `public/images/`.

1. Add the photo to `public/images/…` as WebP, about 1600px on the long side.
2. In `src/content/images.ts`, point `src` at it and update `alt` and `altMl`.
3. Optional: `position: '50% 30%'` fine-tunes the crop.

The gallery's tile shapes repeat every six images (portrait, landscape, landscape, portrait, portrait, landscape);
keep to that order when adding more. Only use photos without another business's watermark.

## Structure

```
src/
  config/site.ts            business details (single source of truth)
  content/                  copy, services, images — data only
  components/
    layout/                 Navbar, MobileMenu, Footer
    sections/               Hero, About, Services, Approach, Gallery, CallToAction, Contact, EnquiryForm
    ui/                     Button, Container, SectionHeading, Reveal, Logo, ResponsiveImage, WhatsAppIcon
  lib/                      contact links (tel/wa.me/mailto), image helpers, motion presets
  entry-server.tsx          build-time prerender entry
scripts/prerender.mjs       injects rendered HTML into dist/index.html
public/                     logo, favicon, robots.txt, sitemap.xml
```

## Notes

- **WhatsApp** uses the first phone number (`site.contact.whatsapp`). Change it there if another partner handles WhatsApp.
- The enquiry form has no backend: it composes a WhatsApp message the visitor reviews and sends.
- Motion respects `prefers-reduced-motion`. The hero entrance is pure CSS so it plays before hydration.
- `public/brand/business-card-reference.jpg` is the original brand reference and is not used on the page — delete it before deploying if you prefer.
