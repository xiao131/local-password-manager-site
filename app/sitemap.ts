import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { securityTools } from '@/lib/securityToolsCatalog.mjs'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl

  const blogRoutes = allBlogs
    .filter((post) => !post.draft)
    .map((post) => ({
      url: `${siteUrl}/${post.path}`,
      lastModified: post.lastmod || post.date,
    }))

  const staticToolRoutes = [
    'tools/password-generator',
    'tools/password-strength-checker',
    'tools/account-security-checklist',
  ]

  const dynamicToolRoutes = securityTools.map((tool) => tool.href.replace(/^\//, ''))
  const englishToolRoutes = securityTools.map((tool) => `en${tool.href}`)

  const routes = Array.from(
    new Set([
      '',
      'en',
      'en/blog',
      'en/tools',
      'en/compare',
      'en/download',
      'en/about',
      'en/privacy',
      'en/terms',
      'download',
      'blog',
      'tools',
      'compare',
      'compare/local-password-manager-vs-notes',
      'compare/local-password-manager-vs-browser-password-manager',
      'compare/offline-password-manager-vs-cloud-password-manager',
      'privacy',
      'localpass/privacy.html',
      'terms',
      'about',
      'tags',
      ...staticToolRoutes,
      ...dynamicToolRoutes,
      ...englishToolRoutes,
    ])
  ).map((route) => ({
    url: route ? `${siteUrl}/${route}` : siteUrl,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...blogRoutes]
}
