'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { abstractsApi } from '@/lib/api'
import AppLayout from '@/components/AppLayout'
import AuthorsInput from '@/components/AuthorsInput'
import ProfessionalStatusInput from '@/components/ProfessionalStatusInput'
import { useLanguage } from '@/components/LanguageProvider'
import { countryOptions } from '@/lib/countries'
import { typeWording } from '@/lib/i18n/messages'
import {
  GUIDELINES_URL,
  MAX_ABSTRACT_WORDS,
  MAX_TITLE_WORDS,
  SUBMISSION_DEADLINE,
  SUB_THEMES,
  joinExamples,
  subThemeText,
  genderOptions,
  presentationTypes,
  subThemeOptions,
} from '@/lib/submission'

// Dynamically import the RichTextEditor to avoid SSR issues
const RichTextEditor = dynamic(() => import('@/components/RichTextEditor'), {
  ssr: false,
  loading: () => <EditorLoading />,
})


function EditorLoading() {
  const { m } = useLanguage()
  return <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">{m.form.loadingEditor}</div>
}

function isSubmissionClosed() {
  return new Date() >= SUBMISSION_DEADLINE
}

export default function SubmitAbstractPage() {
  const router = useRouter()
  const { locale, m } = useLanguage()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  // Changing this key resets the author rows when the form is cleared
  const [formKey, setFormKey] = useState(0)
  const [submissionClosed, setSubmissionClosed] = useState(isSubmissionClosed)

  const [formData, setFormData] = useState<{
    subThemeCategory: string
    title: string
    authorInformation: string
    presentationType: '' | 'Oral' | 'Poster' | 'Workshop'
    presenterFullName: string
    presenterEmail: string
    presenterPhone: string
    presenterInstitution: string
    presenterCountry: string
    presenterGender: string
    professionalStatus: string
    deanContact: string
    abstractBody: string
  }>({
    subThemeCategory: '',
    title: '',
    authorInformation: '',
    presentationType: '',
    presenterFullName: '',
    presenterEmail: '',
    presenterPhone: '',
    presenterInstitution: '',
    presenterCountry: '',
    presenterGender: '',
    professionalStatus: '',
    deanContact: '',
    abstractBody: '',
  })

  // Check if user is authenticated
  useEffect(() => {
    const user = localStorage.getItem('user')
    if (!user) {
      router.push('/auth/login?role=submitter')
    }
  }, [router])

  // Auto-close at deadline
  useEffect(() => {
    if (submissionClosed) return
    const msUntilDeadline = SUBMISSION_DEADLINE.getTime() - Date.now()
    if (msUntilDeadline <= 0) {
      setSubmissionClosed(true)
      return
    }
    const timer = setTimeout(() => setSubmissionClosed(true), msUntilDeadline)
    return () => clearTimeout(timer)
  }, [submissionClosed])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAbstractBodyChange = (value: string) => {
    setFormData((prev) => ({ ...prev, abstractBody: value }))
  }

  const countWords = (text: string) => {
    const words = text.trim().split(/\s+/).filter((word) => word.length > 0)
    return words.length
  }

  const wording = typeWording(m, formData.presentationType)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    // Validate title word count
    const titleWords = countWords(formData.title)
    if (titleWords > MAX_TITLE_WORDS) {
      setError(m.form.titleTooLong(MAX_TITLE_WORDS))
      return
    }

    // Validate abstract body word count
    const plainText = formData.abstractBody.replace(/<[^>]*>/g, ' ').trim()
    const bodyWords = countWords(plainText)
    if (bodyWords > MAX_ABSTRACT_WORDS) {
      setError(wording.bodyTooLong(MAX_ABSTRACT_WORDS))
      return
    }

    // Validate required fields have valid enum values
    if (!formData.subThemeCategory) {
      setError(m.form.selectSubTheme)
      return
    }
    if (!formData.presentationType) {
      setError(m.form.selectType)
      return
    }
    if (!formData.presenterGender) {
      setError(m.form.selectGender)
      return
    }
    if (!formData.professionalStatus.trim()) {
      setError(wording.person.statusMissing)
      return
    }

    setLoading(true)

    try {
      const response = await abstractsApi.create({
        subThemeCategory: formData.subThemeCategory,
        title: formData.title,
        authorInformation: formData.authorInformation,
        presentationType: formData.presentationType,
        presenterFullName: formData.presenterFullName,
        presenterEmail: formData.presenterEmail,
        presenterPhone: formData.presenterPhone,
        presenterInstitution: formData.presenterInstitution,
        presenterCountry: formData.presenterCountry,
        presenterGender: formData.presenterGender,
        professionalStatus: formData.professionalStatus,
        deanContact: formData.deanContact,
        abstractBody: formData.abstractBody,
      })

      if (response.data) {
        setSuccess(true)
        setTimeout(() => {
          router.push('/submit/success')
        }, 2000)
      } else {
        setError(response.message || m.form.submitFailed)
      }
    } catch (err) {
      setError(m.form.genericError)
    } finally {
      setLoading(false)
    }
  }

  const selectedSubTheme = SUB_THEMES.find(({ name }) => name === formData.subThemeCategory)

  return (
    <AppLayout>
      <div className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h1 className="text-3xl font-bold text-primary-700">{m.form.submitTitle}</h1>
            <p className="text-gray-600 mt-1">
              {m.form.submitSubtitle}
            </p>
            <p className="text-sm text-gray-600 mt-3">
              {m.form.submitIntro}{' '}
              <a
                href={GUIDELINES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 underline hover:text-primary-700"
              >
                {m.form.readGuidelines}
              </a>
            </p>
          </div>

          {/* Submission Closed Banner */}
          {submissionClosed && (
            <div className="bg-white rounded-lg shadow-md p-10 text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{m.form.closedTitle}</h2>
              <p className="text-gray-600 max-w-md mx-auto">
                {m.form.closedText}
              </p>
            </div>
          )}

        {/* Form — hidden once submissions close */}
        {!submissionClosed && (
        <div className="bg-white rounded-lg shadow-md p-8">
          {error && (
            <div className="mb-6 p-4 bg-accent-red/10 border border-accent-red text-accent-red rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-accent-green/20 border border-accent-green text-green-800 rounded-lg">
              {m.form.submitted}
            </div>
          )}

          <p className="text-sm text-gray-500 mb-6">
            <span className="text-accent-red">*</span> {m.form.requiredQuestion}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Sub-Theme Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {m.form.subTheme} <span className="text-accent-red">*</span>
              </label>
              <p className="text-sm text-gray-500 italic mb-2">
                {m.form.subThemeHint}
              </p>
              <select
                name="subThemeCategory"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.subThemeCategory}
                onChange={handleInputChange}
              >
                <option value="">{m.form.choose}</option>
                {subThemeOptions(locale).map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              {selectedSubTheme && (
                <p className="text-sm text-gray-500 mt-2">
                  <span className="font-medium">{m.form.examples}</span>{' '}
                  {joinExamples(subThemeText(selectedSubTheme, locale).examples, locale)}
                </p>
              )}
            </div>

            {/* Type of presentation */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {m.form.presentationType} <span className="text-accent-red">*</span>
              </label>
              <select
                name="presentationType"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presentationType}
                onChange={handleInputChange}
              >
                <option value="">{m.form.choose}</option>
                {presentationTypes(locale).map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Abstract Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.title} <span className="text-accent-red">*</span>
              </label>
              <p className="text-sm text-gray-500 italic mb-2">{m.form.titleHint(MAX_TITLE_WORDS)}</p>
              <input
                type="text"
                name="title"
                required
                placeholder={m.form.yourAnswer}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.title}
                onChange={handleInputChange}
              />
              <p className="text-xs text-gray-500 mt-1">
                {m.form.words(countWords(formData.title), MAX_TITLE_WORDS)}
              </p>
            </div>

            {/* Author Information */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.contributors.heading} <span className="text-accent-red">*</span>
              </label>
              <p className="text-sm text-gray-500 italic mb-2">
                {wording.contributors.hint}
              </p>
              <AuthorsInput
                wording={wording.contributors}
                key={formKey}
                value={formData.authorInformation}
                onChange={(authorInformation) =>
                  setFormData((prev) => ({ ...prev, authorInformation }))
                }
              />
            </div>

            {/* Presenter's Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person.fullName} <span className="text-accent-red">*</span>
              </label>
              <input
                type="text"
                name="presenterFullName"
                required
                placeholder={m.form.yourAnswer}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterFullName}
                onChange={handleInputChange}
              />
            </div>

            {/* Presenter's Email Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person.email} <span className="text-accent-red">*</span>
              </label>
              <input
                type="email"
                name="presenterEmail"
                required
                placeholder={m.form.yourAnswer}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterEmail}
                onChange={handleInputChange}
              />
            </div>

            {/* Presenter's Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person.phone} <span className="text-accent-red">*</span>
              </label>
              <input
                type="tel"
                name="presenterPhone"
                required
                placeholder={m.form.yourAnswer}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterPhone}
                onChange={handleInputChange}
              />
            </div>

            {/* Presenter's Affiliated Institution */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person.institution} <span className="text-accent-red">*</span>
              </label>
              <input
                type="text"
                name="presenterInstitution"
                required
                placeholder={m.form.yourAnswer}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterInstitution}
                onChange={handleInputChange}
              />
            </div>

            {/* Country of the Presenter's Affiliated Institution */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person.country}{' '}
                <span className="text-accent-red">*</span>
              </label>
              <select
                name="presenterCountry"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterCountry}
                onChange={handleInputChange}
              >
                <option value="">{m.form.choose}</option>
                {countryOptions(locale).map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Presenter's Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person.gender} <span className="text-accent-red">*</span>
              </label>
              <select
                name="presenterGender"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterGender}
                onChange={handleInputChange}
              >
                <option value="">{m.form.choose}</option>
                {genderOptions(locale).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Professional Status */}
            <ProfessionalStatusInput
              key={`status-${formKey}`}
              label={wording.person.status}
              value={formData.professionalStatus}
              onChange={(professionalStatus) =>
                setFormData((prev) => ({ ...prev, professionalStatus }))
              }
            />

            {/* Optional: Dean contact */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {m.form.deanSubmit}
              </label>
              <textarea
                name="deanContact"
                rows={3}
                placeholder={m.form.yourAnswer}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.deanContact}
                onChange={handleInputChange}
              />
            </div>

            {/* Abstract Body */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.body} <span className="text-accent-red">*</span>
              </label>
              <p className="text-sm text-gray-500 italic mb-2">
                {m.form.maxWords(MAX_ABSTRACT_WORDS)} {wording.bodyHint}
              </p>
              <RichTextEditor
                value={formData.abstractBody}
                onChange={handleAbstractBodyChange}
                placeholder={wording.bodyPlaceholder}
                maxWords={MAX_ABSTRACT_WORDS}
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? m.form.submitting : m.form.submit}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm(m.form.confirmClear)) {
                    setFormKey((key) => key + 1)
                    setFormData({
                      subThemeCategory: '',
                      title: '',
                      authorInformation: '',
                      presentationType: '',
                      presenterFullName: '',
                      presenterEmail: '',
                      presenterPhone: '',
                      presenterInstitution: '',
                      presenterCountry: '',
                      presenterGender: '',
                      professionalStatus: '',
                      deanContact: '',
                      abstractBody: '',
                    })
                  }
                }}
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
              >
                {m.form.clear}
              </button>
            </div>
          </form>
        </div>
        )}
        </div>
      </div>
    </AppLayout>
  )
}
