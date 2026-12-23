export const LOCALES = ['en', 'fr'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'
/** Cookie that remembers the chosen language, so the server renders pages in it */
export const LOCALE_COOKIE = 'lang'

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale)
}

/** The chosen language, else French when the browser prefers it, else English */
export function resolveLocale(cookieValue?: string, acceptLanguage?: string | null): Locale {
  if (isLocale(cookieValue)) return cookieValue
  const preferred = acceptLanguage?.split(',')[0]?.trim().toLowerCase() ?? ''
  return preferred.startsWith('fr') ? 'fr' : DEFAULT_LOCALE
}
