'use client'

import { useState } from 'react'
import { PROFESSIONAL_STATUS_OPTIONS } from '@/lib/submission'

interface ProfessionalStatusInputProps {
  /** Whose status it is: "Presenter" or "Lead Facilitator" */
  person: string
  value: string
  onChange: (value: string) => void
}

const OTHER = 'Other'

const INPUT_CLASS =
  'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'

/** A listed status, or "Other" with a text field. The value is always the status itself. */
export default function ProfessionalStatusInput({
  person,
  value,
  onChange,
}: ProfessionalStatusInputProps) {
  const isListed = PROFESSIONAL_STATUS_OPTIONS.some(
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
        {person}&apos;s Professional Status <span className="text-accent-red">*</span>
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
        <option value="">Choose</option>
        {PROFESSIONAL_STATUS_OPTIONS.map((option) => (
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
            Please specify <span className="text-accent-red">*</span>
          </label>
          <input
            id="professionalStatusOther"
            type="text"
            required
            pattern=".*\S.*"
            title={`Enter the ${person.toLowerCase()}'s professional status`}
            placeholder="e.g. Resident, Nurse, Researcher"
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
