import type { Locale } from './config'

const INTL_LOCALE: Record<Locale, string> = { en: 'en-US', fr: 'fr-FR' }

/** A date in the reader's language, such as "Dec 21, 2026" or "21 déc. 2026" */
export function formatDate(
  value: string | number | Date,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' }
) {
  return new Date(value).toLocaleDateString(INTL_LOCALE[locale], options)
}

/** A date and time in the reader's language */
export function formatDateTime(value: string | number | Date, locale: Locale) {
  return new Date(value).toLocaleString(INTL_LOCALE[locale])
}

/** A number in the reader's language, such as 1,250 or 1 250 */
export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions) {
  return value.toLocaleString(INTL_LOCALE[locale], options)
}
