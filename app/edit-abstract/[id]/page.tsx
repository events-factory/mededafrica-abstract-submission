'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { abstractsApi } from '@/lib/api'
import type { Abstract } from '@/lib/types'
import AppLayout from '@/components/AppLayout'
import AuthorsInput from '@/components/AuthorsInput'
import ProfessionalStatusInput from '@/components/ProfessionalStatusInput'
import { useLanguage } from '@/components/LanguageProvider'
import { countryOptions } from '@/lib/countries'
import { typeWording } from '@/lib/i18n/messages'
import {
  MAX_ABSTRACT_WORDS,
  MAX_TITLE_WORDS,
  genderOptions,
  presentationTypes,
  subThemeOptions,
  withSavedValue,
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

export default function EditAbstractPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { locale, m } = useLanguage()
  const [abstractId, setAbstractId] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [abstract, setAbstract] = useState<Abstract | null>(null)

  const [formData, setFormData] = useState<{
    subThemeCategory: string
    title: string
    authorInformation: string
    presentationType: 'Oral' | 'Poster' | 'Workshop'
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
    presentationType: 'Oral',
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

  useEffect(() => {
    const initPage = async () => {
      // Unwrap params
      const { id } = await params
      setAbstractId(id)

      // Check authentication
      const token = localStorage.getItem('authToken')
      const userStr = localStorage.getItem('user')

      if (!token || !userStr) {
        router.push('/auth/login')
        return
      }

      fetchAbstract(id)
    }

    initPage()
  }, [params, router])

  const fetchAbstract = async (id: string) => {
    setLoading(true)
    setError('')

    try {
      const abstractIdNum = parseInt(id)
      const response = await abstractsApi.getById(abstractIdNum)

      if (response.data) {
        const abstractData = response.data
        setAbstract(abstractData)

        // Check if user can edit this abstract
        const userStr = localStorage.getItem('user')
        if (!userStr) {
          router.push('/auth/login')
          return
        }

        const currentUser = JSON.parse(userStr)

        // User must be the owner or co-author
        // For now, we'll check if they're the owner (co-author check would require fetching co-authors)
        if (abstractData.submittedBy !== currentUser.email) {
          setError(m.form.notOwner)
          return
        }

        // Cannot edit if approved or rejected
        if (abstractData.status === 'approved' || abstractData.status === 'rejected') {
          setError(
            abstractData.status === 'approved' ? m.form.cannotEditApproved : m.form.cannotEditRejected
          )
          return
        }

        // Populate form with existing data
        setFormData({
          subThemeCategory: abstractData.subThemeCategory,
          title: abstractData.title,
          authorInformation: abstractData.authorInformation,
          presentationType: abstractData.presentationType as 'Oral' | 'Poster' | 'Workshop',
          presenterFullName: abstractData.presenterFullName,
          presenterEmail: abstractData.presenterEmail,
          presenterPhone: abstractData.presenterPhone,
          presenterInstitution: abstractData.presenterInstitution,
          presenterCountry: abstractData.presenterCountry,
          presenterGender: abstractData.presenterGender || '',
          professionalStatus: abstractData.professionalStatus || '',
          deanContact: abstractData.deanContact || '',
          abstractBody: abstractData.abstractBody,
        })
      } else {
        setError(m.form.loadFailed)
      }
    } catch (err) {
      setError(m.form.loadError)
    } finally {
      setLoading(false)
    }
  }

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
    if (!formData.presenterGender) {
      setError(m.form.selectGender)
      return
    }
    if (!formData.professionalStatus.trim()) {
      setError(wording.person.statusMissing)
      return
    }

    setSaving(true)

    try {
      const response = await abstractsApi.update(parseInt(abstractId), formData)

      if (response.data) {
        setSuccess(true)
        setAbstract(response.data)
        setTimeout(() => {
          router.push(`/submission/${abstractId}`)
        }, 2000)
      } else {
        setError(response.message || m.form.updateFailed)
      }
    } catch (err) {
      setError(m.form.genericError)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">{m.form.loadingAbstract}</div>
      </div>
    )
  }

  if (error && !abstract) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-accent-red mb-4 text-lg font-semibold">{error}</div>
            <Link
              href="/my-submissions"
              className="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-medium"
            >
              {m.form.backToSubmissions}
            </Link>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-primary-700">{m.form.editTitle}</h1>
              <p className="text-gray-600 mt-1">
                {m.form.editSubtitle}
              </p>
              {abstract && (
                <div className="mt-2">
                  <span className="text-sm text-gray-500">
                    {m.form.status}{' '}
                    <span className="font-semibold">{m.form.statuses[abstract.status] ?? abstract.status}</span>
                  </span>
                </div>
              )}
            </div>
            <Link
              href={`/submission/${abstractId}`}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              {m.form.cancel}
            </Link>
          </div>
        </div>

        {/* Info Alert for more_info_requested status */}
        {abstract?.status === 'more_info_requested' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="text-sm font-semibold text-yellow-800 mb-1">
                  {m.form.moreInfoTitle}
                </h3>
                <p className="text-sm text-yellow-700">
                  {m.form.moreInfoText}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-lg shadow-md p-8">
          {error && (
            <div className="mb-6 p-4 bg-accent-red/10 border border-accent-red text-accent-red rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-accent-green/20 border border-accent-green text-green-800 rounded-lg">
              {m.form.updated}
            </div>
          )}

          <p className="text-sm text-gray-500 mb-6">
            <span className="text-accent-red">*</span> {m.form.requiredField}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Sub-Theme Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {m.form.subTheme} <span className="text-accent-red">*</span>
              </label>
              <select
                name="subThemeCategory"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.subThemeCategory}
                onChange={handleInputChange}
              >
                {withSavedValue(subThemeOptions(locale), abstract?.subThemeCategory).map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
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
                {withSavedValue(presentationTypes(locale), abstract?.presentationType).map((type) => (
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formData.presenterInstitution}
                onChange={handleInputChange}
              />
            </div>

            {/* Country */}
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
              label={wording.person.status}
              value={formData.professionalStatus}
              onChange={(professionalStatus) =>
                setFormData((prev) => ({ ...prev, professionalStatus }))
              }
            />

            {/* Optional: Dean contact */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {m.form.deanEdit}
              </label>
              <textarea
                name="deanContact"
                rows={3}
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
                disabled={saving}
                className="px-8 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? m.form.saving : m.form.save}
              </button>
              <Link
                href={`/submission/${abstractId}`}
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-center"
              >
                {m.form.cancel}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  )
}
