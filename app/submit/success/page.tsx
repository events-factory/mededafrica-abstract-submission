'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import AppLayout from '@/components/AppLayout'

export default function SuccessPage() {
  const t = useLanguage().m.success
  return (
    <AppLayout>
      <div className="min-h-[calc(100vh-4rem)] lg:min-h-screen flex items-center justify-center px-4 py-8">
        <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-accent-green rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {t.title}
          </h1>

          <p className="text-gray-600 mb-8">
            {t.text}
          </p>

          <div className="space-y-3">
            <Link
              href="/my-submissions"
              className="block w-full bg-primary-500 text-white text-center py-3 rounded-lg hover:bg-primary-600 transition-colors font-semibold"
            >
              {t.mySubmissions}
            </Link>
            <Link
              href="/submit"
              className="block w-full border-2 border-primary-500 text-primary-500 text-center py-3 rounded-lg hover:bg-primary-50 transition-colors font-semibold"
            >
              {t.another}
            </Link>
            <Link
              href="/"
              className="block w-full text-gray-600 text-center py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {t.home}
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
