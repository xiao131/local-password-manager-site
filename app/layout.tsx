import 'css/tailwind.css'
import 'remark-github-blockquote-alert/alert.css'

import { Space_Grotesk } from 'next/font/google'
import { Analytics, AnalyticsConfig } from 'pliny/analytics'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteMetadata from '@/data/siteMetadata'
import { APP_NAME, APP_STORE_URL } from '@/lib/constants'
import { Metadata, Viewport } from 'next'

const space_grotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
})

const searchEngineVerification: Metadata['verification'] = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
}

const bingSiteVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
const baiduSiteVerification = process.env.NEXT_PUBLIC_BAIDU_SITE_VERIFICATION

if (bingSiteVerification || baiduSiteVerification) {
  searchEngineVerification.other = {
    ...(bingSiteVerification ? { 'msvalidate.01': bingSiteVerification } : {}),
    ...(baiduSiteVerification ? { 'baidu-site-verification': baiduSiteVerification } : {}),
  }
}

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
  verification: searchEngineVerification,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.BASE_PATH || ''
  const colorSchemeScript = `
try {
  const savedTheme = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.classList.toggle('dark', savedTheme === 'dark' || (!savedTheme && prefersDark))
} catch (_) {}
`
  const clickAnalyticsScript = `
document.addEventListener('click', function (event) {
  const target = event.target && event.target.closest('[data-analytics-event]')
  if (!target) return

  const source = target.getAttribute('data-analytics-source') || 'app_store_button'
  const events = [
    target.getAttribute('data-analytics-event'),
    target.getAttribute('data-analytics-extra-event'),
  ].filter(Boolean)

  function track(eventName) {
    const payload = { source: source }
    const umami = window.umami
    if (typeof umami === 'function') {
      umami(eventName, payload)
    } else if (umami && typeof umami.track === 'function') {
      umami.track(eventName, payload)
    }
  }

  events.forEach(track)
})
`
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteMetadata.headerTitle,
      url: siteMetadata.siteUrl,
      description: siteMetadata.description,
      inLanguage: siteMetadata.language,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: APP_NAME,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'iOS',
      url: siteMetadata.siteUrl,
      downloadUrl: APP_STORE_URL,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  ]

  return (
    <html
      lang={siteMetadata.language}
      className={`${space_grotesk.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="apple-touch-icon"
          sizes="76x76"
          href={`${basePath}/static/favicons/apple-touch-icon.png`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`${basePath}/static/favicons/favicon-32x32.png`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={`${basePath}/static/favicons/favicon-16x16.png`}
        />
        <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />
        <link
          rel="mask-icon"
          href={`${basePath}/static/favicons/safari-pinned-tab.svg`}
          color="#0f172a"
        />
        <meta name="msapplication-TileColor" content="#0f172a" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000" />
        <link rel="alternate" type="application/rss+xml" href={`${basePath}/feed.xml`} />
      </head>
      <body className="overflow-x-hidden bg-white text-black antialiased dark:bg-gray-950 dark:text-white">
        <script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script dangerouslySetInnerHTML={{ __html: clickAnalyticsScript }} />
        <div className="flex min-h-screen flex-col">
          <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <Header />
          </div>
          <main className="flex-1">{children}</main>
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}
