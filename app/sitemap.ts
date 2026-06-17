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

  const routes = [
    '',
    'en',
    'en/blog',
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
    ...securityTools.map((tool) => tool.href.replace(/^\//, '')),
  ].map((route) => ({
    url: route ? `${siteUrl}/${route}` : siteUrl,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...blogRoutes]
}
