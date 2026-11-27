import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SITE_URL, SETTINGS } from './site-config'
import './globals.css'

const TITLE = 'Dawnova: every sale, proven'
const DESCRIPTION =
  'Checkout, records and sealed receipts for any Nigerian business that sells in chat: shops, food, digital, provisions and services. Every paid order gets a receipt anyone can check. Free to start; 100 founding businesses from March 2027.'

export const metadata: Metadata = {
  title: { default: TITLE, template: '%s · Dawnova' },
  description: DESCRIPTION,
  applicationName: 'Dawnova',
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: SITE_URL,
    siteName: 'Dawnova',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Dawnova. Every sale, proven.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
    creator: '@dawnovatech',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBF7F0' },
    { media: '(prefers-color-scheme: dark)', color: '#0E1726' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Structured data tells search engines the company facts directly.
  // Keep it true: change it here if the name, founder or links change.
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Dawnova',
    legalName: 'Dawnova Technologies',
    alternateName: 'Swiftex Technologies',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    slogan: 'Every sale, proven.',
    description: DESCRIPTION,
    founder: { '@type': 'Person', name: 'Habeeb Ayodeji Sina-Omigbule', jobTitle: 'Founder and CEO' },
    address: { '@type': 'PostalAddress', addressCountry: 'NG' },
    areaServed: { '@type': 'Country', name: 'Nigeria' },
    sameAs: Object.values(SETTINGS.socials).filter(Boolean),
  }

  return (
    <html lang="en-NG">
      <head>
        <link rel="preload" href="/fonts/outfit-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        {children}
        {/* Cookie-free visitor counts. Switch on in Vercel: project, Analytics, Enable. */}
        <Analytics />
      </body>
    </html>
  )
}
