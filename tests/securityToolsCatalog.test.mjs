import test from 'node:test'
import assert from 'node:assert/strict'

import {
  getSecurityTool,
  securityToolCategories,
  securityTools,
} from '../lib/securityToolsCatalog.mjs'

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

test('security tools catalog adds Bitcoin seed phrase safety tools without a real wallet generator', () => {
  const bitcoinTools = securityTools.filter((tool) => tool.category === 'bitcoin')
  const slugs = bitcoinTools.map((tool) => tool.slug)

  assert.deepEqual(slugs, [
    'bitcoin-seed-phrase-security-checklist',
    'seed-phrase-storage-risk-checker',
    'bip39-mnemonic-explainer',
    'seed-phrase-backup-checklist',
    'test-seed-phrase-demo',
  ])
  assert.ok(bitcoinTools.every((tool) => tool.toolType !== 'bip39Generator'))
  assert.ok(bitcoinTools.every((tool) => !tool.description.includes('真实钱包')))
})

test('bitcoin seed phrase safety tools are localized for English routes', () => {
  const explainer = securityTools.find((tool) => tool.slug === 'bip39-mnemonic-explainer')
  assert.ok(explainer)

  const englishTool = getSecurityTool('bip39-mnemonic-explainer', 'en')

  assert.equal(englishTool.href, '/en/tools/bip39-mnemonic-explainer')
  assert.equal(englishTool.name, 'BIP39 Seed Phrase Explainer')
})
