'use client'

import { useState, useEffect, useCallback } from 'react'
import PrivacyBadge from '@/components/PrivacyBadge'
import { trackEvent } from '@/lib/analytics'

export default function PasswordGenerator() {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(16)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(true)
  const [copied, setCopied] = useState(false)

  const generatePassword = useCallback(
    (shouldTrack = false) => {
      let charset = ''
      if (includeLowercase)
        charset += excludeAmbiguous ? 'abcdefghijkmnopqrstuvwxyz' : 'abcdefghijklmnopqrstuvwxyz'
      if (includeUppercase)
        charset += excludeAmbiguous ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
      if (includeNumbers) charset += excludeAmbiguous ? '23456789' : '0123456789'
      if (includeSymbols)
        charset += excludeAmbiguous ? '!@#$%^&*_-+=?.,' : '!@#$%^&*()_+~`|}{[]:;?><,./-='

      if (charset === '') {
        setPassword('请至少选择一种字符类型')
        return
      }

      let newPassword = ''
      const array = new Uint32Array(length)
      window.crypto.getRandomValues(array)

      for (let i = 0; i < length; i++) {
        newPassword += charset[array[i] % charset.length]
      }
      setPassword(newPassword)
      setCopied(false)
      if (shouldTrack) {
        trackEvent('password_generate', {
          length,
          excludeAmbiguous,
          characterTypes:
            Number(includeLowercase) +
            Number(includeUppercase) +
            Number(includeNumbers) +
            Number(includeSymbols),
        })
      }
    },
    [excludeAmbiguous, includeLowercase, includeNumbers, includeSymbols, includeUppercase, length]
  )

  useEffect(() => {
    generatePassword()
  }, [generatePassword])

  const copyToClipboard = async () => {
    if (!password || password === '请至少选择一种字符类型') return
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy', err)
    }
  }

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            安全密码生成器
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-base text-gray-600 sm:max-w-none sm:text-lg dark:text-gray-400">
            在您的设备本地实时生成高强度随机密码。生成过程在浏览器中完成，不会上传密码内容。
          </p>
          <div className="mt-6 flex justify-center">
            <PrivacyBadge features={['纯前端运行', '不上传数据', '加密学随机数']} />
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-200 sm:p-10 dark:bg-gray-800 dark:ring-gray-700">
          {/* Password Display */}
          <div className="group relative mb-8">
            <div className="flex min-h-[5rem] w-full items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center font-mono text-2xl break-all text-gray-900 sm:text-3xl dark:border-gray-700 dark:bg-gray-900 dark:text-white">
              {password}
            </div>
            <button
              onClick={copyToClipboard}
              className="hover:text-primary-600 dark:hover:text-primary-400 absolute top-1/2 right-4 -translate-y-1/2 p-2 text-gray-400 transition-colors"
              title="复制密码"
            >
              {copied ? (
                <svg
                  className="h-6 w-6 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Controls */}
          <div className="space-y-8">
            <div>
              <div className="mb-4 flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300">
                <span>密码长度</span>
                <span className="text-primary-600 dark:text-primary-400 text-lg">{length}</span>
              </div>
              <input
                type="range"
                min="8"
                max="64"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="accent-primary-600 h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 dark:bg-gray-700"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center space-x-3">
                <input
                  type="checkbox"
                  checked={includeUppercase}
                  onChange={(e) => setIncludeUppercase(e.target.checked)}
                  className="text-primary-600 focus:ring-primary-500 h-5 w-5 rounded border-gray-300"
                />
                <span className="text-gray-700 dark:text-gray-300">大写字母 (A-Z)</span>
              </label>
              <label className="flex cursor-pointer items-center space-x-3">
                <input
                  type="checkbox"
                  checked={includeLowercase}
                  onChange={(e) => setIncludeLowercase(e.target.checked)}
                  className="text-primary-600 focus:ring-primary-500 h-5 w-5 rounded border-gray-300"
                />
                <span className="text-gray-700 dark:text-gray-300">小写字母 (a-z)</span>
              </label>
              <label className="flex cursor-pointer items-center space-x-3">
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                  className="text-primary-600 focus:ring-primary-500 h-5 w-5 rounded border-gray-300"
                />
                <span className="text-gray-700 dark:text-gray-300">数字 (0-9)</span>
              </label>
              <label className="flex cursor-pointer items-center space-x-3">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="text-primary-600 focus:ring-primary-500 h-5 w-5 rounded border-gray-300"
                />
                <span className="text-gray-700 dark:text-gray-300">特殊符号 (!@#$%)</span>
              </label>
              <label className="flex cursor-pointer items-center space-x-3">
                <input
                  type="checkbox"
                  checked={excludeAmbiguous}
                  onChange={(e) => setExcludeAmbiguous(e.target.checked)}
                  className="text-primary-600 focus:ring-primary-500 h-5 w-5 rounded border-gray-300"
                />
                <span className="text-gray-700 dark:text-gray-300">排除易混淆字符 (0/O/1/l/I)</span>
              </label>
            </div>

            <button
              onClick={() => generatePassword(true)}
              className="bg-primary-600 hover:bg-primary-500 w-full rounded-xl py-4 text-lg font-bold text-white shadow-sm transition-colors"
            >
              重新生成密码
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
