import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Moodboard Generator',
  description: 'Generate beautiful moodboards based on your aesthetic and color preferences',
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
