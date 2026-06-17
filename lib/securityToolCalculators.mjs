const ACCOUNT_PRIORITIES = {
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

function getCharsetSize(password) {
  let size = 0
  if (/[a-z]/.test(password)) size += 26
  if (/[A-Z]/.test(password)) size += 26
  if (/[0-9]/.test(password)) size += 10
  if (/[^A-Za-z0-9]/.test(password)) size += 32
  return Math.max(size, 1)
}

function formatDuration(seconds) {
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

export function estimatePasswordCrackTime(password) {
  const value = String(password || '')
  if (!value) {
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
      rating: '高风险',
      timeLabel: formatDuration(averageSeconds),
      advice: '这个密码可能太短或规律太明显，建议改用 16 位以上随机密码或更长的密码短语。',
    }
  }

  if (entropy < 65) {
    return {
      entropy,
      score,
      rating: '中等风险',
      timeLabel: formatDuration(averageSeconds),
      advice: '复杂度已经有一定提升，但重要账号仍建议使用更长、更随机且不复用的密码。',
    }
  }

  return {
    entropy,
    score,
    rating: '低风险',
    timeLabel: formatDuration(averageSeconds),
    advice: '复杂度较好。请继续确保每个重要账号使用不同密码，并妥善保存。',
  }
}

export function calculateReuseRisk({ reusedAccounts, importantAccounts, hasEmailOrPayment }) {
  const reused = Math.max(0, Number(reusedAccounts) || 0)
  const important = Math.max(0, Number(importantAccounts) || 0)
  const score = Math.min(100, reused * 12 + important * 18 + (hasEmailOrPayment ? 25 : 0))

  if (score >= 70) {
    return {
      score,
      level: '高风险',
      advice:
        '邮箱、支付或多个重要账号存在密码复用时，一个网站泄露就可能牵连一串账号。请先更换邮箱、支付和社交账号密码。',
    }
  }

  if (score >= 35) {
    return {
      score,
      level: '中等风险',
      advice: '已经存在一定复用风险。建议先把重要账号分离出来，再逐步清理普通网站的重复密码。',
    }
  }

  return {
    score,
    level: '低风险',
    advice: '当前复用风险较低。继续保持重要账号独立密码，并定期整理不用的账号。',
  }
}

export function getAccountPriority(accountType) {
  return ACCOUNT_PRIORITIES[accountType] || ACCOUNT_PRIORITIES.forum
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
