import type { Metadata } from 'next'
import './globals.css'
import SessionExpiredModal from '@/components/SessionExpiredModal'
import { LanguageProvider } from '@/components/LanguageProvider'
import { getLocale } from '@/lib/i18n/server'

export const metadata: Metadata = {
  title: 'MedEdAfrica 2027 Abstract Submission',
  description: 'Submit your abstract to MedEdAfrica 2027, 12–14 July 2027, Windhoek, Namibia',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  return (
    <html lang={locale}>
      <body>
        <LanguageProvider initialLocale={locale}>
          {children}
          <SessionExpiredModal />
        </LanguageProvider>
      </body>
    </html>
  )
}
