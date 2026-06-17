const ACCOUNT_PRIORITIES_ZH = {
  email: {
    level: '最高优先级',
    color: 'text-red-600 dark:text-red-400',
    advice: '先保护主邮箱。邮箱通常能重置其他账号密码，建议使用独立强密码并开启两步验证。',
  },
  payment: {
    level: '最高优先级',
    color: 'text-red-600 dark:text-red-400',
    advice: '支付、银行和购物账号要优先处理。请确保密码不复用，并检查绑定设备和付款方式。',
  },
  social: {
    level: '高优先级',
    color: 'text-orange-600 dark:text-orange-400',
    advice: '社交账号被盗后容易影响联系人和身份信誉，建议开启两步验证并移除陌生登录设备。',
  },
  work: {
    level: '高优先级',
    color: 'text-orange-600 dark:text-orange-400',
    advice: '工作账号可能关联文件、客户或内部系统，请优先使用独立密码和设备验证。',
  },
  cloud: {
    level: '高优先级',
    color: 'text-orange-600 dark:text-orange-400',
    advice: '云盘和照片账号包含大量个人资料，建议检查共享链接、登录设备和恢复邮箱。',
  },
  shopping: {
    level: '中优先级',
    color: 'text-yellow-600 dark:text-yellow-400',
    advice: '购物账号建议使用独立密码，尤其是绑定了地址、手机号或免密支付的平台。',
  },
  entertainment: {
    level: '中优先级',
    color: 'text-yellow-600 dark:text-yellow-400',
    advice: '影音、游戏和会员账号也不应长期复用核心密码，至少与邮箱和支付账号分开。',
  },
  forum: {
    level: '低优先级',
    color: 'text-green-600 dark:text-green-400',
    advice: '论坛和临时账号风险较低，但不要复用邮箱、支付、社交账号的密码。',
  },
}

const ACCOUNT_PRIORITIES_EN = {
  email: {
    level: 'Highest priority',
    color: 'text-red-600 dark:text-red-400',
    advice:
      'Protect your main email first. It can often reset other accounts, so use a unique strong password and two-factor authentication.',
  },
  payment: {
    level: 'Highest priority',
    color: 'text-red-600 dark:text-red-400',
    advice:
      'Payment, banking, and shopping accounts should be handled early. Avoid password reuse and review trusted devices and payment methods.',
  },
  social: {
    level: 'High priority',
    color: 'text-orange-600 dark:text-orange-400',
    advice:
      'A stolen social account can affect contacts and identity reputation. Enable two-factor authentication and remove unknown devices.',
  },
  work: {
    level: 'High priority',
    color: 'text-orange-600 dark:text-orange-400',
    advice:
      'Work accounts may connect to files, customers, or internal systems. Use unique passwords and device verification.',
  },
  cloud: {
    level: 'High priority',
    color: 'text-orange-600 dark:text-orange-400',
    advice:
      'Cloud storage and photo accounts can contain personal data. Review sharing links, signed-in devices, and recovery email settings.',
  },
  shopping: {
    level: 'Medium priority',
    color: 'text-yellow-600 dark:text-yellow-400',
    advice:
      'Shopping accounts should use unique passwords, especially when they store addresses, phone numbers, or payment methods.',
  },
  entertainment: {
    level: 'Medium priority',
    color: 'text-yellow-600 dark:text-yellow-400',
    advice:
      'Streaming, gaming, and membership accounts should not reuse core passwords. Keep them separate from email and payment accounts.',
  },
  forum: {
    level: 'Low priority',
    color: 'text-green-600 dark:text-green-400',
    advice:
      'Forum and temporary accounts are lower risk, but they still should not reuse email, payment, or social account passwords.',
  },
}

function getCharsetSize(password) {
  let size = 0
  if (/[a-z]/.test(password)) size += 26
  if (/[A-Z]/.test(password)) size += 26
  if (/[0-9]/.test(password)) size += 10
  if (/[^A-Za-z0-9]/.test(password)) size += 32
  return Math.max(size, 1)
}

function formatDuration(seconds, locale = 'zh') {
  if (locale === 'en') {
    if (!Number.isFinite(seconds) || seconds <= 0) return 'almost instantly'
    if (seconds < 60) return `within ${Math.max(1, Math.round(seconds))} seconds`
    const minutes = seconds / 60
    if (minutes < 60) return `about ${Math.round(minutes)} minutes`
    const hours = minutes / 60
    if (hours < 24) return `about ${Math.round(hours)} hours`
    const days = hours / 24
    if (days < 365) return `about ${Math.round(days)} days`
    const years = days / 365
    if (years < 10000) return `about ${Math.round(years).toLocaleString('en-US')} years`
    return 'far beyond 10,000 years'
  }

  if (!Number.isFinite(seconds) || seconds <= 0) return '几乎立刻'
  if (seconds < 60) return `${Math.max(1, Math.round(seconds))} 秒内`
  const minutes = seconds / 60
  if (minutes < 60) return `约 ${Math.round(minutes)} 分钟`
  const hours = minutes / 60
  if (hours < 24) return `约 ${Math.round(hours)} 小时`
  const days = hours / 24
  if (days < 365) return `约 ${Math.round(days)} 天`
  const years = days / 365
  if (years < 10000) return `约 ${Math.round(years).toLocaleString('zh-CN')} 年`
  return '远超一万年'
}

export function estimatePasswordCrackTime(password, locale = 'zh') {
  const value = String(password || '')
  if (!value) {
    if (locale === 'en') {
      return {
        entropy: 0,
        score: 0,
        rating: 'Unknown',
        timeLabel: 'Enter a password',
        advice: 'The estimate runs locally in your browser and does not upload password content.',
      }
    }

    return {
      entropy: 0,
      score: 0,
      rating: '未知',
      timeLabel: '请输入密码',
      advice: '输入后会在浏览器本地估算复杂度，不会上传密码内容。',
    }
  }

  const charsetSize = getCharsetSize(value)
  const entropy = Math.log2(charsetSize) * value.length
  const guessesPerSecond = 10_000_000_000
  const averageSeconds = 2 ** Math.max(entropy - 1, 0) / guessesPerSecond
  const score = Math.max(0, Math.min(100, Math.round((entropy / 90) * 100)))

  if (entropy < 40) {
    return {
      entropy,
      score,
      rating: locale === 'en' ? 'High risk' : '高风险',
      timeLabel: formatDuration(averageSeconds, locale),
      advice:
        locale === 'en'
          ? 'This password may be too short or too predictable. Use a random password of at least 16 characters or a longer passphrase.'
          : '这个密码可能太短或规律太明显，建议改用 16 位以上随机密码或更长的密码短语。',
    }
  }

  if (entropy < 65) {
    return {
      entropy,
      score,
      rating: locale === 'en' ? 'Medium risk' : '中等风险',
      timeLabel: formatDuration(averageSeconds, locale),
      advice:
        locale === 'en'
          ? 'Complexity is better, but important accounts should still use longer, more random, unique passwords.'
          : '复杂度已经有一定提升，但重要账号仍建议使用更长、更随机且不复用的密码。',
    }
  }

  return {
    entropy,
    score,
    rating: locale === 'en' ? 'Low risk' : '低风险',
    timeLabel: formatDuration(averageSeconds, locale),
    advice:
      locale === 'en'
        ? 'Complexity looks good. Keep using different passwords for important accounts and store them safely.'
        : '复杂度较好。请继续确保每个重要账号使用不同密码，并妥善保存。',
  }
}

export function calculateReuseRisk(
  { reusedAccounts, importantAccounts, hasEmailOrPayment },
  locale = 'zh'
) {
  const reused = Math.max(0, Number(reusedAccounts) || 0)
  const important = Math.max(0, Number(importantAccounts) || 0)
  const score = Math.min(100, reused * 12 + important * 18 + (hasEmailOrPayment ? 25 : 0))

  if (score >= 70) {
    return {
      score,
      level: locale === 'en' ? 'High risk' : '高风险',
      advice:
        locale === 'en'
          ? 'When email, payment, or multiple important accounts reuse a password, one website leak can expose many accounts. Change email, payment, and social account passwords first.'
          : '邮箱、支付或多个重要账号存在密码复用时，一个网站泄露就可能牵连一串账号。请先更换邮箱、支付和社交账号密码。',
    }
  }

  if (score >= 35) {
    return {
      score,
      level: locale === 'en' ? 'Medium risk' : '中等风险',
      advice:
        locale === 'en'
          ? 'There is some reuse risk. Separate important accounts first, then clean up repeated passwords on lower-risk sites.'
          : '已经存在一定复用风险。建议先把重要账号分离出来，再逐步清理普通网站的重复密码。',
    }
  }

  return {
    score,
    level: locale === 'en' ? 'Low risk' : '低风险',
    advice:
      locale === 'en'
        ? 'Reuse risk is currently low. Keep important accounts on unique passwords and review unused accounts regularly.'
        : '当前复用风险较低。继续保持重要账号独立密码，并定期整理不用的账号。',
  }
}

export function getAccountPriority(accountType, locale = 'zh') {
  const priorities = locale === 'en' ? ACCOUNT_PRIORITIES_EN : ACCOUNT_PRIORITIES_ZH
  return priorities[accountType] || priorities.forum
}

export function calculateChecklistProgress(answers) {
  const values = Object.values(answers || {})
  const total = values.length
  const completed = values.filter(Boolean).length

  return {
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  }
}

export function calculateSeedPhraseStorageRisk(
  { hasScreenshot, inCloudDrive, sentInChat, hasPaperBackup, hasMultipleLocations, testedRecovery },
  locale = 'zh'
) {
  const score = Math.min(
    100,
    (hasScreenshot ? 35 : 0) +
      (inCloudDrive ? 35 : 0) +
      (sentInChat ? 30 : 0) +
      (!hasPaperBackup ? 15 : 0) +
      (!hasMultipleLocations ? 10 : 0) +
      (!testedRecovery ? 10 : 0)
  )

  if (score >= 70) {
    return {
      score,
      level: locale === 'en' ? 'High risk' : '高风险',
      advice:
        locale === 'en'
          ? 'Screenshots, cloud drives, or chat records can expose a seed phrase. Move the backup offline, remove online copies after confirming recovery, and consider using a fresh wallet if exposure is possible.'
          : '截图、云端或聊天记录会让助记词暴露。请先转为离线备份，确认恢复方式后清理线上副本；如果已经可能泄露，应考虑迁移到新钱包。',
    }
  }

  if (score >= 35) {
    return {
      score,
      level: locale === 'en' ? 'Medium risk' : '中等风险',
      advice:
        locale === 'en'
          ? 'The backup has some weaknesses. Prefer paper or metal offline storage, avoid single-location failure, and test recovery with a safe workflow.'
          : '当前备份方式仍有薄弱点。建议使用纸质或金属离线备份，避免单点丢失，并在安全流程下做恢复演练。',
    }
  }

  return {
    score,
    level: locale === 'en' ? 'Low risk' : '低风险',
    advice:
      locale === 'en'
        ? 'The storage pattern looks safer. Keep the phrase offline, private, and recoverable, and never enter it into random websites.'
        : '当前保存方式相对稳妥。请继续保持离线、私密、可恢复，并且不要把助记词输入陌生网站。',
  }
}
