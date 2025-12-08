import type { Metadata, Viewport } from 'next'
import { Inter, Heebo } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { SkipToContent } from '@/components/SkipToContent'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  variable: '--font-heebo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Lumina - Personalized Learning Roadmaps',
    template: '%s | Lumina',
  },
  description:
    'Lumina provides personalized road maps for learning school and university subjects.',
  keywords: ['learning', 'education', 'courses', 'university', 'study'],
  authors: [{ name: 'Lumina Study' }],
  creator: 'Lumina Study',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'https://lumina.study'
  ),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Lumina',
    title: 'Lumina - Personalized Learning Roadmaps',
    description:
      'Lumina provides personalized road maps for learning school and university subjects.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumina - Personalized Learning Roadmaps',
    description:
      'Lumina provides personalized road maps for learning school and university subjects.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${inter.variable} ${heebo.variable} font-sans`}>
        <SkipToContent />
        <Providers>
          <div id="main-content">{children}</div>
        </Providers>
      </body>
    </html>
  )
}
