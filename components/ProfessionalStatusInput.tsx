'use client'

import { useState } from 'react'
import { professionalStatusOptions } from '@/lib/submission'
import { useLanguage } from '@/components/LanguageProvider'

interface ProfessionalStatusInputProps {
  /** The question, such as "Presenter’s Professional Status" */
  label: string
  value: string
  onChange: (value: string) => void
}

const OTHER = 'Other'

const INPUT_CLASS =
  'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'

/** A listed status, or "Other" with a text field. The value is always the status itself. */
export default function ProfessionalStatusInput({
  label,
  value,
  onChange,
}: ProfessionalStatusInputProps) {
  const { locale, m } = useLanguage()
  // Labels are translated; the values sent to the API stay in English
  const options = professionalStatusOptions(locale)
  const isListed = options.some(
    (option) => option.value === value && value !== OTHER
  )
  const [otherChosen, setOtherChosen] = useState(false)
  // Any other saved text, such as "Resident", was written by the submitter
  const isOther = otherChosen || (!isListed && value !== '')

  return (
    <div>
      <label
        htmlFor="professionalStatus"
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label} <span className="text-accent-red">*</span>
      </label>
      <select
        id="professionalStatus"
        required
        className={INPUT_CLASS}
        value={isOther ? OTHER : value}
        onChange={(e) => {
          const choice = e.target.value
          setOtherChosen(choice === OTHER)
          onChange(choice === OTHER ? '' : choice)
        }}
      >
        <option value="">{m.form.choose}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {isOther && (
        <div className="mt-3">
          <label
            htmlFor="professionalStatusOther"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            {m.form.otherSpecify} <span className="text-accent-red">*</span>
          </label>
          <input
            id="professionalStatusOther"
            type="text"
            required
            pattern=".*\S.*"
            title={m.form.fillField(label)}
            placeholder={m.form.otherPlaceholder}
            className={INPUT_CLASS}
            value={value === OTHER ? '' : value}
            onChange={(e) => {
              setOtherChosen(true)
              onChange(e.target.value)
            }}
          />
        </div>
      )}
    </div>
  )
}
