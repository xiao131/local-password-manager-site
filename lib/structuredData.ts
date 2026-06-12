import { APP_NAME } from '@/lib/constants'

export type JsonLd = Record<string, unknown> | Record<string, unknown>[]

export type BreadcrumbItem = {
  name: string
  path: string
}

type FaqItem = {
  question: string
  answer: string
}

type WebApplicationInput = {
  name: string
  description: string
  path: string
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://localpasswordmanager.app').replace(
  /\/$/,
  ''
)

export function absoluteUrl(pathname: string) {
  if (/^https?:\/\//.test(pathname)) return pathname
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  return `${siteUrl}${normalizedPath}`
}

export function buildFaqPageJsonLd(items: FaqItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildWebApplicationJsonLd({
  name,
  description,
  path,
}: WebApplicationInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Runs locally in the browser.',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    provider: {
      '@type': 'Organization',
      name: APP_NAME,
      url: siteUrl,
    },
  }
}

export function buildBreadcrumbListJsonLd(items: BreadcrumbItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
