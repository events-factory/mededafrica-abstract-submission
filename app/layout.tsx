import type { Metadata } from 'next'
import './globals.css'
import SessionExpiredModal from '@/components/SessionExpiredModal'

export const metadata: Metadata = {
  title: 'MedEdAfrica 2027 Abstract Submission',
  description: 'Submit your abstract to MedEdAfrica 2027, 12–14 July 2027, Windhoek, Namibia',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <SessionExpiredModal />
      </body>
    </html>
  )
}
