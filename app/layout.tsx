import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "CodePrep — La banque de vraies questions d'entretiens techniques",
  description:
    "Entraînez-vous sur les questions EXACTES posées en entretien chez Google, Amazon, Meta, Datadog, Doctolib et les scale-ups françaises. Solutions multi-langages, analyses de complexité et pratique à l'oral en français.",
  keywords: [
    'entretien technique',
    'préparation entretien développeur',
    'questions entretien SDE',
    'LeetCode alternative',
    'entretien Google Amazon Meta',
    'préparation entretien France',
  ],
  openGraph: {
    title: 'CodePrep — Préparation aux entretiens techniques',
    description:
      "La banque de vraies questions d'entretiens techniques pour développeurs. Pas seulement du LeetCode.",
    locale: 'fr_FR',
    type: 'website',
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} light bg-background`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
