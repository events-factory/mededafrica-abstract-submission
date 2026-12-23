'use client'

import { LOCALES, type Locale } from '@/lib/i18n/config'
import { useLanguage } from '@/components/LanguageProvider'

const NAMES: Record<Locale, string> = { en: 'English', fr: 'Français' }

const FOCUS_CLASS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500'

/**
 * responsive: one compact button on phones and both languages from the sm breakpoint (header).
 * full: always both languages. compact: always the single button (collapsed sidebar).
 */
export default function LanguageSwitcher({
  variant = 'responsive',
}: {
  variant?: 'responsive' | 'full' | 'compact'
}) {
  const { locale, m, setLocale } = useLanguage()
  const other = LOCALES.find((option) => option !== locale) ?? locale

  return (
    <>
      {/* Phones: one button that switches to the other language, to leave room for the logos */}
      <button
        type="button"
        lang={other}
        onClick={() => setLocale(other)}
        aria-label={NAMES[other]}
        title={NAMES[other]}
        className={`${variant === 'responsive' ? 'sm:hidden' : variant === 'full' ? 'hidden' : ''} px-2 py-1 rounded-md border border-gray-300 text-xs font-semibold uppercase text-primary-600 hover:bg-primary-50 transition-colors ${FOCUS_CLASS}`}
      >
        {other}
      </button>

      <div
        role="group"
        aria-label={m.header.language}
        className={`${variant === 'responsive' ? 'hidden sm:flex' : variant === 'full' ? 'flex' : 'hidden'} w-fit rounded-lg border border-gray-300 p-0.5 text-sm`}
      >
        {LOCALES.map((option) => (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={locale === option}
            aria-label={NAMES[option]}
            title={NAMES[option]}
            onClick={() => locale !== option && setLocale(option)}
            className={`px-2.5 py-1 rounded-md font-semibold uppercase transition-colors ${FOCUS_CLASS} ${
              locale === option ? 'bg-primary-500 text-white' : 'text-gray-600 hover:bg-primary-50'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </>
  )
}
