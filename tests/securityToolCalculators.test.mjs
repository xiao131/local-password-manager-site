import test from 'node:test'
import assert from 'node:assert/strict'

import {
  calculateChecklistProgress,
  calculateReuseRisk,
  calculateSeedPhraseStorageRisk,
  estimatePasswordCrackTime,
  getAccountPriority,
} from '../lib/securityToolCalculators.mjs'

test('estimatePasswordCrackTime ranks longer mixed passwords above short numeric passwords', () => {
  const weak = estimatePasswordCrackTime('123456')
  const strong = estimatePasswordCrackTime('v9Q!r2M#s7L@p4Tz')

  assert.equal(weak.rating, '高风险')
  assert.ok(strong.score > weak.score)
  assert.equal(strong.rating, '低风险')
})

test('calculateReuseRisk marks reused passwords on important accounts as high risk', () => {
  const result = calculateReuseRisk({
    reusedAccounts: 5,
    importantAccounts: 2,
    hasEmailOrPayment: true,
  })

  assert.equal(result.level, '高风险')
  assert.ok(result.score >= 80)
  assert.match(result.advice, /邮箱|支付/)
})

test('getAccountPriority treats email and payment accounts as top priority', () => {
  assert.equal(getAccountPriority('email').level, '最高优先级')
  assert.equal(getAccountPriority('payment').level, '最高优先级')
  assert.equal(getAccountPriority('forum').level, '低优先级')
})

test('calculateChecklistProgress returns completed count and percent', () => {
  const result = calculateChecklistProgress({
    enabled2fa: true,
    savedRecoveryCodes: false,
    uniquePassword: true,
    reviewedDevices: false,
  })

  assert.deepEqual(result, {
    completed: 2,
    total: 4,
    percent: 50,
  })
})

test('calculateSeedPhraseStorageRisk flags screenshots and cloud copies as high risk', () => {
  const result = calculateSeedPhraseStorageRisk(
    {
      hasScreenshot: true,
      inCloudDrive: true,
      sentInChat: false,
      hasPaperBackup: false,
      hasMultipleLocations: false,
      testedRecovery: false,
    },
    'zh'
  )

  assert.equal(result.level, '高风险')
  assert.ok(result.score >= 80)
  assert.match(result.advice, /截图|云端/)
})
