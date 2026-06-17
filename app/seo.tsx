import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'

interface PageSEOProps {
  title: string
  description?: string
  image?: string
  path?: string
  locale?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

export function genPageMetadata({
  title,
  description,
  image,
  path = './',
  locale = siteMetadata.locale,
  ...rest
}: PageSEOProps): Metadata {
  const pageDescription = description || siteMetadata.description
  const isEnglish = locale === 'en_US'
  const siteTitle = isEnglish ? siteMetadata.headerTitle : siteMetadata.title
  const fullTitle = `${title} | ${siteTitle}`

  return {
    title: isEnglish ? { absolute: fullTitle } : title,
    description: pageDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description: pageDescription,
      url: path,
      siteName: siteTitle,
      images: image ? [image] : [siteMetadata.socialBanner],
      locale,
      type: 'website',
    },
    twitter: {
      title: fullTitle,
      description: pageDescription,
      card: 'summary_large_image',
      images: image ? [image] : [siteMetadata.socialBanner],
    },
    ...rest,
  }
}
