'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { abstractsApi } from '@/lib/api'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AuthorsInput from '@/components/AuthorsInput'
import ProfessionalStatusInput from '@/components/ProfessionalStatusInput'
import {
  COUNTRIES,
  GENDER_OPTIONS,
  GUIDELINES_URL,
  MAX_ABSTRACT_WORDS,
  MAX_TITLE_WORDS,
  PRESENTATION_TYPES,
  SUBMISSION_DEADLINE,
  SUB_THEMES,
  SUB_THEME_OPTIONS,
  submissionWording,
} from '@/lib/submission'

// Dynamically import the RichTextEditor to avoid SSR issues
const RichTextEditor = dynamic(() => import('@/components/RichTextEditor'), {
  ssr: false,
  loading: () => <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">Loading editor...</div>,
})


function isSubmissionClosed() {
  return new Date() >= SUBMISSION_DEADLINE
}

export default function SubmitAbstractPage() {
  const router = useRouter()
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

  const wording = submissionWording(formData.presentationType)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    // Validate title word count
    const titleWords = countWords(formData.title)
    if (titleWords > MAX_TITLE_WORDS) {
      setError(`Title must be maximum ${MAX_TITLE_WORDS} words`)
      return
    }

    // Validate abstract body word count
    const plainText = formData.abstractBody.replace(/<[^>]*>/g, ' ').trim()
    const bodyWords = countWords(plainText)
    if (bodyWords > MAX_ABSTRACT_WORDS) {
      setError(`${wording.body} must be maximum ${MAX_ABSTRACT_WORDS} words`)
      return
    }

    // Validate required fields have valid enum values
    if (!formData.subThemeCategory) {
      setError('Please select a sub-theme category')
      return
    }
    if (!formData.presentationType) {
      setError('Please select a presentation type')
      return
    }
    if (!formData.presenterGender) {
      setError('Please select a gender')
      return
    }
    if (!formData.professionalStatus.trim()) {
      setError(`Please enter the ${wording.person.toLowerCase()}'s professional status`)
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
        setError(response.message || 'Submission failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const selectedSubTheme = SUB_THEMES.find(({ name }) => name === formData.subThemeCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex flex-col">
      <Header />
      <div className="flex-1 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="bg-white rounded-lg shadow-md p-6 my-6">
            <h1 className="text-3xl font-bold text-primary-700">Submit Your Abstract</h1>
            <p className="text-gray-600 mt-1">
              MedEdAfrica 2027 · 12–14 July 2027 · Windhoek, Namibia
            </p>
            <p className="text-sm text-gray-600 mt-3">
              Submissions close on 1 March 2027 at 23:59 CAT. You can submit as many
              abstracts as you want, but each presenter can present only two.{' '}
              <a
                href={GUIDELINES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 underline hover:text-primary-700"
              >
                Read the submission guidelines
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
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Abstract Submissions Are Closed</h2>
              <p className="text-gray-600 max-w-md mx-auto">
                The submission window has ended. Thank you for your interest in the MedEdAfrica Conference.
                If you believe this is an error, please contact the organizing committee.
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
              Abstract submitted successfully! Redirecting...
            </div>
          )}

          <p className="text-sm text-gray-500 mb-6">
            <span className="text-accent-red">*</span> Indicates required question
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Sub-Theme Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sub-Theme Category <span className="text-accent-red">*</span>
              </label>
              <p className="text-sm text-gray-500 italic mb-2">
                Select the sub-theme most relevant to your abstract
              </p>
              <select
                name="subThemeCategory"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.subThemeCategory}
                onChange={handleInputChange}
              >
                <option value="">Choose</option>
                {SUB_THEME_OPTIONS.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              {selectedSubTheme && (
                <p className="text-sm text-gray-500 mt-2">
                  <span className="font-medium">Examples of what fits:</span> {selectedSubTheme.examples}
                </p>
              )}
            </div>

            {/* Type of presentation */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type of presentation <span className="text-accent-red">*</span>
              </label>
              <select
                name="presentationType"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presentationType}
                onChange={handleInputChange}
              >
                <option value="">Choose</option>
                {PRESENTATION_TYPES.map((type) => (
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
              <p className="text-sm text-gray-500 italic mb-2">Maximum {MAX_TITLE_WORDS} words, no abbreviations</p>
              <input
                type="text"
                name="title"
                required
                placeholder="Your answer"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.title}
                onChange={handleInputChange}
              />
              <p className="text-xs text-gray-500 mt-1">
                Words: {countWords(formData.title)} / {MAX_TITLE_WORDS}
              </p>
            </div>

            {/* Author Information */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.contributor} Information <span className="text-accent-red">*</span>
              </label>
              <p className="text-sm text-gray-500 italic mb-2">
                Give the details of every {wording.contributor.toLowerCase()}. Use &ldquo;Add another{' '}
                {wording.contributor.toLowerCase()}&rdquo; to add as many as you need.
              </p>
              <AuthorsInput
                contributor={wording.contributor}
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
                {wording.person}&apos;s Full Name <span className="text-accent-red">*</span>
              </label>
              <input
                type="text"
                name="presenterFullName"
                required
                placeholder="Your answer"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterFullName}
                onChange={handleInputChange}
              />
            </div>

            {/* Presenter's Email Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person}&apos;s Email Address <span className="text-accent-red">*</span>
              </label>
              <input
                type="email"
                name="presenterEmail"
                required
                placeholder="Your answer"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterEmail}
                onChange={handleInputChange}
              />
            </div>

            {/* Presenter's Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person}&apos;s Phone Number <span className="text-accent-red">*</span>
              </label>
              <input
                type="tel"
                name="presenterPhone"
                required
                placeholder="Your answer"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterPhone}
                onChange={handleInputChange}
              />
            </div>

            {/* Presenter's Affiliated Institution */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person}&apos;s Affiliated Institution <span className="text-accent-red">*</span>
              </label>
              <input
                type="text"
                name="presenterInstitution"
                required
                placeholder="Your answer"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterInstitution}
                onChange={handleInputChange}
              />
            </div>

            {/* Country of the Presenter's Affiliated Institution */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Country of the {wording.person}&apos;s Affiliated Institution{' '}
                <span className="text-accent-red">*</span>
              </label>
              <select
                name="presenterCountry"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterCountry}
                onChange={handleInputChange}
              >
                <option value="">Choose</option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Presenter's Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {wording.person}&apos;s Gender <span className="text-accent-red">*</span>
              </label>
              <select
                name="presenterGender"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterGender}
                onChange={handleInputChange}
              >
                <option value="">Choose</option>
                {GENDER_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Professional Status */}
            <ProfessionalStatusInput
              key={`status-${formKey}`}
              person={wording.person}
              value={formData.professionalStatus}
              onChange={(professionalStatus) =>
                setFormData((prev) => ({ ...prev, professionalStatus }))
              }
            />

            {/* Optional: Dean contact */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Optional: Please provide the email address and contact details of the Dean of School
                of Medicine or Provost at your University so we can invite them to the conference.
              </label>
              <textarea
                name="deanContact"
                rows={3}
                placeholder="Your answer"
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
                Maximum {MAX_ABSTRACT_WORDS} words. {wording.bodyHint}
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
                {loading ? 'Submitting...' : 'Submit'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Are you sure you want to clear the form?')) {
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
                Clear form
              </button>
            </div>
          </form>
        </div>
        )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
