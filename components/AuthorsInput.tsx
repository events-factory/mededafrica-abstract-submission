'use client'

import { useId, useState } from 'react'
import { emptyAuthor, formatAuthors, parseAuthors, type Author } from '@/lib/authors'
import type { TypeWording } from '@/lib/i18n/messages'
import { useLanguage } from '@/components/LanguageProvider'
import { countryOptions } from '@/lib/countries'

interface AuthorsInputProps {
  /** Labels for authors, or for facilitators of a workshop */
  wording: TypeWording['contributors']
  /** Read once, on mount. Change the component's key to reset it. */
  value: string
  onChange: (value: string) => void
}

const INPUT_CLASS =
  'w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent'

// The keys are the parts of the authorInformation text sent to the API; only the labels are translated
const TEXT_FIELDS: { key: Exclude<keyof Author, 'country'>; type: string; required: boolean }[] = [
  { key: 'name', type: 'text', required: true },
  { key: 'degree', type: 'text', required: false },
  { key: 'email', type: 'email', required: false },
  { key: 'institution', type: 'text', required: true },
]

export default function AuthorsInput({ wording, value, onChange }: AuthorsInputProps) {
  const id = useId()
  const { locale, m } = useLanguage()
  const fields = m.form.authorFields
  // null: the saved text is free text from an earlier form, so keep editing it as text
  const [authors, setAuthors] = useState<Author[] | null>(() =>
    value ? parseAuthors(value) : [emptyAuthor()]
  )

  if (!authors) {
    return (
      <>
        <textarea
          name="authorInformation"
          aria-label={wording.heading}
          required
          rows={6}
          className={INPUT_CLASS}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <p className="text-xs text-gray-500 mt-1">
          {wording.legacyHint}
        </p>
      </>
    )
  }

  const update = (next: Author[]) => {
    setAuthors(next)
    onChange(formatAuthors(next))
  }

  const setField = (index: number, key: keyof Author, fieldValue: string) =>
    update(authors.map((author, i) => (i === index ? { ...author, [key]: fieldValue } : author)))

  return (
    <div className="space-y-4">
      {authors.map((author, index) => (
        <fieldset key={index} className="border border-gray-200 bg-gray-50 rounded-lg p-4">
          <legend className="sr-only">{wording.item(index + 1)}</legend>
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-primary-700">
              {wording.item(index + 1)}
            </span>
            {authors.length > 1 && (
              <button
                type="button"
                onClick={() => update(authors.filter((_, i) => i !== index))}
                aria-label={wording.remove(index + 1)}
                className="text-sm font-medium text-red-700 hover:underline"
              >
                {wording.removeButton}
              </button>
            )}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {TEXT_FIELDS.map(({ key, type, required }) => (
              <div key={key}>
                <label htmlFor={`${id}-${index}-${key}`} className="block text-sm text-gray-700 mb-1">
                  {fields[key]} {required && <span className="text-accent-red">*</span>}
                </label>
                <input
                  id={`${id}-${index}-${key}`}
                  type={type}
                  required={required}
                  pattern={required ? '.*\\S.*' : undefined}
                  title={required ? m.form.fillField(fields[key]) : undefined}
                  className={INPUT_CLASS}
                  value={author[key]}
                  onChange={(e) => setField(index, key, e.target.value)}
                />
              </div>
            ))}
            <div>
              <label htmlFor={`${id}-${index}-country`} className="block text-sm text-gray-700 mb-1">
                {fields.country} <span className="text-accent-red">*</span>
              </label>
              <select
                id={`${id}-${index}-country`}
                required
                className={INPUT_CLASS}
                value={author.country}
                onChange={(e) => setField(index, 'country', e.target.value)}
              >
                <option value="">{m.form.choose}</option>
                {countryOptions(locale).map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>
      ))}
      <button
        type="button"
        onClick={() => update([...authors, emptyAuthor()])}
        className="px-4 py-2 border-2 border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50 transition-colors font-semibold"
      >
        {wording.add}
      </button>
    </div>
  )
}
