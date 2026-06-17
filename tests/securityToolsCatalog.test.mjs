import test from 'node:test'
import assert from 'node:assert/strict'

import { securityToolCategories, securityTools } from '../lib/securityToolsCatalog.mjs'

test('security tools catalog includes existing tools and at least 12 new free tools', () => {
  const slugs = securityTools.map((tool) => tool.slug)

  assert.ok(slugs.includes('password-generator'))
  assert.ok(slugs.includes('password-strength-checker'))
  assert.ok(slugs.includes('account-security-checklist'))
  assert.ok(securityTools.length >= 15)
})

test('security tools catalog paths are unique and under /tools', () => {
  const paths = securityTools.map((tool) => tool.href)
  const uniquePaths = new Set(paths)

  assert.equal(uniquePaths.size, paths.length)
  assert.ok(paths.every((path) => path.startsWith('/tools/')))
})

test('security tools catalog is grouped into reader-facing categories', () => {
  assert.ok(securityToolCategories.length >= 4)

  for (const category of securityToolCategories) {
    assert.ok(category.title)
    assert.ok(category.description)
    assert.ok(category.tools.length > 0)
  }
})
