'use client'

import { useState } from 'react'
import PrivacyBadge from '@/components/PrivacyBadge'
import { trackEvent } from '@/lib/analytics'

const commonWeakPasswords = [
  '123456',
  '12345678',
  '123456789',
  'password',
  'qwerty',
  'abc123',
  '111111',
  '000000',
  'admin',
  'letmein',
  'iloveyou',
  '5201314',
]

const keyboardSequences = ['qwerty', 'asdf', 'zxcv', 'qazwsx', '1qaz', 'zaq12wsx']

function hasSequentialChars(pwd: string) {
  const lower = pwd.toLowerCase()
  const sequences = [
    '0123456789',
    '9876543210',
    'abcdefghijklmnopqrstuvwxyz',
    'zyxwvutsrqponmlkjihgfedcba',
  ]
  return sequences.some((sequence) => {
    for (let index = 0; index <= sequence.length - 3; index += 1) {
      if (lower.includes(sequence.slice(index, index + 3))) return true
    }
    return false
  })
}

export default function PasswordStrengthChecker() {
  const [password, setPassword] = useState('')

  const checkStrength = (pwd: string) => {
    let score = 0
    const feedback: string[] = []
    const lower = pwd.toLowerCase()

    if (!pwd)
      return {
        score: 0,
        feedback: ['请输入密码以进行检测。'],
        label: '未知',
        color: 'bg-gray-200 dark:bg-gray-700',
      }

    if (pwd.length < 8) {
      feedback.push('密码太短，建议至少 12 个字符。')
    } else if (pwd.length >= 16) {
      score += 3
      feedback.push('密码长度非常好。')
    } else if (pwd.length >= 12) {
      score += 2
      feedback.push('密码长度较好。')
    } else {
      score += 1
    }

    const typeCount = [
      /[a-z]/.test(pwd),
      /[A-Z]/.test(pwd),
      /[0-9]/.test(pwd),
      /[^A-Za-z0-9]/.test(pwd),
    ].filter(Boolean).length

    score += typeCount

    if (!/[a-z]/.test(pwd) && !/[A-Z]/.test(pwd)) feedback.push('建议加入大小写字母。')
    if (!/[0-9]/.test(pwd)) feedback.push('建议加入数字。')
    if (!/[^A-Za-z0-9]/.test(pwd)) feedback.push('建议加入特殊符号（如 !@#$）。')

    if (pwd.length >= 8 && typeCount <= 2) feedback.push('密码字符种类较少，容易被字典攻击。')

    if (commonWeakPasswords.includes(lower)) {
      score = Math.min(score, 1)
      feedback.push('这是常见弱密码，请不要继续使用。')
    }

    if (/^[a-zA-Z]+$/.test(pwd) || /^[0-9]+$/.test(pwd)) {
      score = Math.min(score, 2)
      feedback.push('不要只使用纯字母或纯数字。')
    }

    if (/(.)\1{2,}/.test(pwd)) {
      score -= 1
      feedback.push('存在连续重复字符，建议打散或重新生成。')
    }

    if (hasSequentialChars(pwd) || keyboardSequences.some((sequence) => lower.includes(sequence))) {
      score -= 1
      feedback.push('包含连续数字、字母或键盘序列，建议避免。')
    }

    score = Math.max(0, Math.min(8, score))
    if (feedback.length === 0) feedback.push('没有发现明显的弱密码模式。')

    if (score <= 2) return { score, feedback, label: '弱', color: 'bg-red-500' }
    if (score <= 4) return { score, feedback, label: '中等', color: 'bg-yellow-500' }
    if (score <= 6) return { score, feedback, label: '强', color: 'bg-blue-500' }
    return { score, feedback, label: '非常强', color: 'bg-green-500' }
  }

  const result = checkStrength(password)
  const strengthPercent = Math.min(100, Math.max(0, (result.score / 8) * 100))

  const handlePasswordBlur = () => {
    if (!password) return
    trackEvent('password_strength_check', {
      lengthBucket: password.length < 8 ? 'short' : password.length < 12 ? 'medium' : 'long',
      rating: result.label,
    })
  }

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            密码强度检测
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            想知道你的密码够不够安全？立即测试。所有检测均在你的浏览器本地完成，不会上传密码内容。
          </p>
          <div className="mt-6 flex justify-center">
            <PrivacyBadge features={['纯本地计算', '密码不离开浏览器']} />
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-200 sm:p-10 dark:bg-gray-800 dark:ring-gray-700">
          <div className="mb-8">
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={handlePasswordBlur}
              placeholder="在这里输入你要测试的密码..."
              autoComplete="off"
              spellCheck={false}
              className="focus:ring-primary-500 w-full rounded-2xl border border-gray-300 bg-gray-50 px-6 py-5 text-xl text-gray-900 transition-all outline-none focus:border-transparent focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
            />
          </div>

          {password && (
            <div className="space-y-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-lg font-medium text-gray-900 dark:text-white">
                  安全评级：
                </span>
                <span className={`rounded-full px-4 py-1 font-bold text-white ${result.color}`}>
                  {result.label}
                </span>
              </div>

              <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className={`h-full transition-all duration-500 ${result.color}`}
                  style={{ width: `${strengthPercent}%` }}
                ></div>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-900/50">
                <h3 className="mb-4 font-medium text-gray-900 dark:text-white">分析与建议：</h3>
                <ul className="space-y-2">
                  {result.feedback.map((msg, i) => (
                    <li key={i} className="flex items-start text-gray-600 dark:text-gray-400">
                      <svg
                        className={`mr-2 h-5 w-5 flex-shrink-0 ${msg.includes('棒') || msg.includes('好') ? 'text-green-500' : 'text-yellow-500'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        {msg.includes('棒') || msg.includes('好') ? (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        ) : (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                          />
                        )}
                      </svg>
                      {msg}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
