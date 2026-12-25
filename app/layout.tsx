import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Sofia_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import TelephoneTracker from '@/components/layout/TelephoneTracker'
import WholeHomeOfferPrompt from '@/components/layout/WholeHomeOfferPrompt'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  // Only semibold and bold are rendered in the display font (measured on
  // every sitemap page); 400/500 were downloaded without being used.
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
})

// DM Sans няма кирилица и българският текст падаше на Arial.
const sofiaSans = Sofia_Sans({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://domexpertmebel.com'),
  applicationName: 'Дом Експерт Мебел',
  title: {
    default: 'Мебели по поръчка София и Благоевград | Дом Експерт Мебел',
    template: '%s | Дом Експерт Мебел',
  },
  description: 'Семейна фирма за мебели по поръчка. Кухни, гардероби, спални и офис мебели с оглед — 50 €, приспадат се, монтаж и 5 години гаранция на корпуса.',
  authors: [{ name: 'Дом Експерт Мебел' }],
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'bg_BG',
    siteName: 'Дом Експерт Мебел',
    title: 'Мебели по поръчка София и Благоевград | Дом Експерт Мебел',
    description: 'Семейна фирма за мебели по поръчка. Оглед 50 €, приспадат се, платен 3D проект с приспадане при поръчка и 5 години гаранция на корпуса.',
    url: 'https://domexpertmebel.com/',
    images: [{ url: '/images/og/home.webp', width: 1200, height: 630, type: 'image/webp', alt: 'Мебели по поръчка – Дом Експерт Мебел' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Мебели по поръчка | Дом Експерт Мебел',
    description: 'Мебели по поръчка в Благоевград, София и региона.',
    images: ['/images/og/home.webp'],
  },
  verification: {
    google: 'x5xQdqBdODlXpaSyVftbqIMvjO0yuPo_D31lm-JCS4U',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#241D17',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg" className={`${cormorant.variable} ${sofiaSans.variable}`}>
      <body className="font-body bg-warm-white text-charcoal">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-walnut focus:text-white focus:rounded">
          Прескочи към съдържанието
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <TelephoneTracker />
        <WholeHomeOfferPrompt />
      </body>
    </html>
  )
}
