'use client'

import { useId, useState } from 'react'
import { emptyAuthor, formatAuthors, parseAuthors, type Author } from '@/lib/authors'
import { COUNTRIES } from '@/lib/submission'

interface AuthorsInputProps {
  /** What each person is called: "Author" or "Facilitator" */
  contributor: string
  /** Read once, on mount. Change the component's key to reset it. */
  value: string
  onChange: (value: string) => void
}

const INPUT_CLASS =
  'w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent'

const TEXT_FIELDS: { key: keyof Author; label: string; type: string; required: boolean }[] = [
  { key: 'name', label: 'Full Name', type: 'text', required: true },
  { key: 'degree', label: 'Highest Degree', type: 'text', required: false },
  { key: 'email', label: 'Email', type: 'email', required: false },
  { key: 'institution', label: 'Institution', type: 'text', required: true },
]

export default function AuthorsInput({ contributor, value, onChange }: AuthorsInputProps) {
  const id = useId()
  const contributorLower = contributor.toLowerCase()
  // null: the saved text is free text from an earlier form, so keep editing it as text
  const [authors, setAuthors] = useState<Author[] | null>(() =>
    value ? parseAuthors(value) : [emptyAuthor()]
  )

  if (!authors) {
    return (
      <>
        <textarea
          name="authorInformation"
          aria-label={`${contributor} Information`}
          required
          rows={6}
          className={INPUT_CLASS}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <p className="text-xs text-gray-500 mt-1">
          To add another {contributorLower}, start a new line with their full name, highest degree, email,
          institution and country.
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
          <legend className="sr-only">{contributor} {index + 1}</legend>
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-primary-700">
              {contributor} {index + 1}
            </span>
            {authors.length > 1 && (
              <button
                type="button"
                onClick={() => update(authors.filter((_, i) => i !== index))}
                aria-label={`Remove ${contributorLower} ${index + 1}`}
                className="text-sm font-medium text-red-700 hover:underline"
              >
                Remove
              </button>
            )}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {TEXT_FIELDS.map(({ key, label, type, required }) => (
              <div key={key}>
                <label htmlFor={`${id}-${index}-${key}`} className="block text-sm text-gray-700 mb-1">
                  {label} {required && <span className="text-accent-red">*</span>}
                </label>
                <input
                  id={`${id}-${index}-${key}`}
                  type={type}
                  required={required}
                  pattern={required ? '.*\\S.*' : undefined}
                  title={required ? `Enter the ${contributorLower}'s ${label.toLowerCase()}` : undefined}
                  className={INPUT_CLASS}
                  value={author[key]}
                  onChange={(e) => setField(index, key, e.target.value)}
                />
              </div>
            ))}
            <div>
              <label htmlFor={`${id}-${index}-country`} className="block text-sm text-gray-700 mb-1">
                Country <span className="text-accent-red">*</span>
              </label>
              <select
                id={`${id}-${index}-country`}
                required
                className={INPUT_CLASS}
                value={author.country}
                onChange={(e) => setField(index, 'country', e.target.value)}
              >
                <option value="">Choose</option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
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
        + Add another {contributorLower}
      </button>
    </div>
  )
}
