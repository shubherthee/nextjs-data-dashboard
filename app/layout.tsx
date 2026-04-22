import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Table App',
  description: 'A Next.js application with Tailwind CSS displaying data tables',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
