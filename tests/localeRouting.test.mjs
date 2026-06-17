import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const read = (path) => readFileSync(path, 'utf8')

test('English navigation stays under English routes for first-party pages', () => {
  const source = read('data/headerNavLinks.ts')
  const englishBlock = source.match(/en:\s*\[([\s\S]*?)\n\s*\],/)?.[1] || ''

  for (const href of ['/en/tools', '/en/blog', '/en/compare', '/en/download', '/en/about']) {
    assert.match(englishBlock, new RegExp(`href: '${href}'`))
  }

  for (const href of ['/tools', '/compare', '/download', '/about']) {
    assert.doesNotMatch(englishBlock, new RegExp(`href: '${href}'`))
  }
})

test('English first-party routes exist for header and footer destinations', () => {
  for (const pagePath of [
    'app/en/tools/page.tsx',
    'app/en/tools/[slug]/page.tsx',
    'app/en/compare/page.tsx',
    'app/en/download/page.tsx',
    'app/en/about/page.tsx',
    'app/en/privacy/page.tsx',
    'app/en/terms/page.tsx',
  ]) {
    assert.equal(existsSync(pagePath), true, `${pagePath} should exist`)
  }
})

test('shared chrome and hero use English copy on English routes', () => {
  const header = read('components/Header.tsx')
  const footer = read('components/Footer.tsx')
  const hero = read('components/HeroSection.tsx')

  assert.match(header, /usePathname/)
  assert.match(header, /locale === 'en' \? '\/en' : '\/'/)
  assert.match(footer, /Privacy Policy/)
  assert.match(footer, /Terms/)
  assert.match(hero, /Offline/)
  assert.match(hero, /app-screenshot-password-generator\.webp/)
})

test('English metadata uses an English-only site title', () => {
  const seo = read('app/seo.tsx')

  assert.match(seo, /locale === 'en_US'/)
  assert.match(seo, /absolute/)
  assert.match(seo, /siteMetadata\.headerTitle/)
})
