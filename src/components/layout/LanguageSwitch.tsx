import { cn } from '../../lib/cn'
import { localePaths, useLocale } from '../../i18n/locale'

/**
 * Switches between English and Malayalam. Each label is written in the language
 * it leads to, so it can be read by the person who needs it. A plain link: it
 * works without JavaScript and search engines can follow it.
 */
export function LanguageSwitch({ className }: { className?: string }) {
  const target = useLocale() === 'ml' ? 'en' : 'ml'
  return (
    <a
      href={localePaths[target]}
      hrefLang={target}
      lang={target}
      aria-label={target === 'ml' ? 'മലയാളത്തിൽ കാണുക' : 'View in English'}
      className={cn(
        'inline-flex h-11 shrink-0 items-center rounded-full border border-gold-500/60 px-2.5 text-[0.875rem] font-semibold whitespace-nowrap text-plum-900 max-[374px]:px-2 max-[374px]:text-[0.8125rem] sm:px-4 sm:text-[0.9375rem]',
        'transition-colors duration-500 ease-luxe hover:border-plum-900 hover:bg-plum-900 hover:text-ivory',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500',
        className,
      )}
    >
      {target === 'ml' ? 'മലയാളം' : 'English'}
    </a>
  )
}
