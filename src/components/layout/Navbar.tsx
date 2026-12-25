import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { site } from '../../config/site'
import { useCopy } from '../../i18n/locale'
import { whatsappHref } from '../../lib/contact-links'
import { cn } from '../../lib/cn'
import { useContactChooser } from '../contact/ContactChooser'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'
import { LanguageSwitch } from './LanguageSwitch'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const chooseNumber = useContactChooser()
  const t = useCopy()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth >= 1280 && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      root.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const solid = scrolled && !menuOpen

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 text-plum-900 transition-[background-color,box-shadow] duration-500 ease-luxe',
        solid ? 'bg-ivory/90 shadow-[0_1px_0_rgba(46,12,37,0.08)] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <Container
        className={cn(
          'flex items-center justify-between gap-3 transition-[height] duration-500 ease-luxe',
          solid ? 'h-18' : 'h-20 lg:h-24',
        )}
      >
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3.5 rounded-full max-[479px]:gap-2.5 max-[374px]:gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
          aria-label={t.common.backToTop}
          onClick={() => setMenuOpen(false)}
        >
          <Logo decorative className="size-11 shrink-0 ring-1 max-[374px]:size-9 max-[349px]:size-8 ring-gold-500/30 lg:size-12" />
          {/* The full business name shows at every width; small phones tighten the medallion and type to fit it. */}
          <span className="flex min-w-0 flex-col leading-none">
            <span lang="en" className="font-serif text-[1.4rem] font-medium tracking-[0.24em] uppercase max-[479px]:text-[1.2rem] max-[479px]:tracking-[0.1em] max-[389px]:text-[1.1rem] max-[389px]:tracking-[0.04em] max-[349px]:text-[1rem]">{site.name}</span>
            <span className="mt-1.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-gold-600 uppercase max-[479px]:mt-1 max-[479px]:text-[0.625rem] max-[479px]:leading-[1.2] max-[479px]:tracking-[0.02em] max-[374px]:tracking-normal max-[349px]:text-[0.5625rem] xl:max-w-48 xl:leading-[1.3]">
              {t.tagline}
            </span>
          </span>
        </a>

        {/* The full menu needs 1280px beside the logo and button; below that the Menu button takes over. */}
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {t.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    'eyebrow relative py-2 whitespace-nowrap text-plum-900/70 transition-colors duration-300 hover:text-plum-900',
                    'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold-500',
                    'after:transition-transform after:duration-500 after:ease-luxe hover:after:scale-x-100',
                    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-6">
          <LanguageSwitch />

          <div className="hidden lg:block">
            <Button
              href={whatsappHref(t.whatsappMessage)}
              external
              variant="primary"
              icon={<WhatsAppIcon />}
              onClick={chooseNumber('whatsapp')}
              className="h-11 px-5"
            >
              {t.common.whatsappUs}
            </Button>
          </div>

          <button
            type="button"
            className="-mr-1 flex h-11 min-w-11 items-center justify-end gap-3 focus-visible:outline-2 focus-visible:outline-gold-500 xl:hidden"
            aria-label={menuOpen ? t.common.close : t.common.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="eyebrow max-sm:hidden">{menuOpen ? t.common.close : t.common.menu}</span>
            <span aria-hidden className="relative block h-3 w-6">
              <span
                className={cn(
                  'absolute left-0 h-px w-6 bg-current transition-all duration-500 ease-luxe',
                  menuOpen ? 'top-1.5 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'absolute right-0 h-px bg-current transition-all duration-500 ease-luxe',
                  menuOpen ? 'top-1.5 w-6 -rotate-45' : 'top-3 w-4',
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      <AnimatePresence>{menuOpen && <MobileMenu onNavigate={() => setMenuOpen(false)} />}</AnimatePresence>
    </header>
  )
}
