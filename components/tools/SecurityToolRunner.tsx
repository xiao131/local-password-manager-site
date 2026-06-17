'use client'

import { useState } from 'react'
import Link from 'next/link'
import PrivacyBadge from '@/components/PrivacyBadge'
import { trackEvent } from '@/lib/analytics'
import {
  calculateChecklistProgress,
  calculateReuseRisk,
  estimatePasswordCrackTime,
  getAccountPriority,
} from '@/lib/securityToolCalculators.mjs'

type Tool = {
  slug: string
  name: string
  description: string
  icon: string
  toolType?: string
  checklist?: string[]
  privacyFeatures?: string[]
}

const passphraseWords = [
  '松树',
  '月亮',
  '海盐',
  '火山',
  '纸船',
  '星河',
  '橙子',
  '石桥',
  '风铃',
  '青鸟',
  '山谷',
  '银杏',
  '雨巷',
  '灯塔',
  '白鲸',
  '竹林',
  '云朵',
  '蓝莓',
  '雪松',
  '溪流',
]

const answerWords = [
  'north',
  'river',
  'silver',
  'orbit',
  'paper',
  'garden',
  'signal',
  'harbor',
  'violet',
  'copper',
  'planet',
  'forest',
  'winter',
  'canyon',
  'rocket',
  'saffron',
]

function randomInt(max: number) {
  const array = new Uint32Array(1)
  window.crypto.getRandomValues(array)
  return array[0] % max
}

function pickRandom<T>(items: T[]) {
  return items[randomInt(items.length)]
}

function generateFromCharset(length: number, charset: string) {
  return Array.from({ length }, () => charset[randomInt(charset.length)]).join('')
}

function hasWeakPinPattern(pin: string) {
  return /(\d)\1{2,}/.test(pin) || '0123456789'.includes(pin) || '9876543210'.includes(pin)
}

function ToolShell({ tool, children }: { tool: Tool; children: React.ReactNode }) {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-10 text-center">
          <Link
            href="/tools"
            className="text-primary-600 dark:text-primary-400 mb-6 inline-flex text-sm font-medium hover:underline"
          >
            ← 返回免费工具
          </Link>
          <div className="mb-4 text-5xl" aria-hidden="true">
            {tool.icon}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            {tool.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-400">
            {tool.description}
          </p>
          <div className="mt-6 flex justify-center">
            <PrivacyBadge features={tool.privacyFeatures || ['纯前端运行', '不上传数据']} />
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-200 sm:p-10 dark:bg-gray-800 dark:ring-gray-700">
          {children}
        </div>
      </div>
    </div>
  )
}

function ResultBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-2xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-900/50">
      <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">{title}</h2>
      <div className="text-gray-600 dark:text-gray-400">{children}</div>
    </div>
  )
}

function CopyableOutput({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    if (!value) return
    await navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="space-y-4">
      <div className="flex min-h-[4.5rem] items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 p-5 text-center font-mono text-xl break-all text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white">
        {value}
      </div>
      <button
        onClick={copy}
        className="bg-primary-600 hover:bg-primary-500 w-full rounded-xl px-5 py-3 font-semibold text-white transition-colors"
      >
        {copied ? '已复制' : '复制结果'}
      </button>
    </div>
  )
}

function PassphraseTool({ tool }: { tool: Tool }) {
  const [wordCount, setWordCount] = useState(5)
  const [separator, setSeparator] = useState('-')
  const [phrase, setPhrase] = useState('')

  const generate = () => {
    const words = Array.from({ length: wordCount }, () => pickRandom(passphraseWords))
    const suffix = generateFromCharset(2, '23456789')
    const nextPhrase = `${words.join(separator)}${separator}${suffix}`
    setPhrase(nextPhrase)
    trackEvent('tool_generate', { tool: tool.slug })
  }

  return (
    <ToolShell tool={tool}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">词语数量</span>
          <select
            value={wordCount}
            onChange={(event) => setWordCount(Number(event.target.value))}
            className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          >
            {[4, 5, 6, 7].map((value) => (
              <option key={value} value={value}>
                {value} 个词
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">分隔符</span>
          <select
            value={separator}
            onChange={(event) => setSeparator(event.target.value)}
            className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          >
            {['-', '.', '_', '#'].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>
      <button
        onClick={generate}
        className="bg-primary-600 hover:bg-primary-500 mt-6 w-full rounded-xl px-5 py-3 font-semibold text-white transition-colors"
      >
        生成密码短语
      </button>
      {phrase && (
        <div className="mt-6">
          <CopyableOutput value={phrase} />
        </div>
      )}
    </ToolShell>
  )
}

function CrackTimeTool({ tool, masterMode = false }: { tool: Tool; masterMode?: boolean }) {
  const [password, setPassword] = useState('')
  const result = estimatePasswordCrackTime(password)
  const checks = [
    { label: '至少 16 个字符', pass: password.length >= 16 },
    {
      label: '包含大小写、数字或符号中的多种类型',
      pass:
        new Set(
          [
            /[a-z]/.test(password),
            /[A-Z]/.test(password),
            /[0-9]/.test(password),
            /[^A-Za-z0-9]/.test(password),
          ].filter(Boolean)
        ).size >= 1 &&
        [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((rule) => rule.test(password)).length >=
          3,
    },
    {
      label: '不包含明显连续数字或字母',
      pass: !/(123|234|345|456|567|678|789|abc|qwe|asd)/i.test(password),
    },
    { label: '不使用生日、姓名、手机号等个人信息', pass: password.length > 0 },
  ]

  const handleBlur = () => {
    if (!password) return
    trackEvent('tool_check', { tool: tool.slug, rating: result.rating })
  }

  return (
    <ToolShell tool={tool}>
      <input
        type="text"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        onBlur={handleBlur}
        placeholder={masterMode ? '输入主密码进行本地检测...' : '输入密码进行本地估算...'}
        autoComplete="off"
        spellCheck={false}
        className="focus:ring-primary-500 w-full rounded-2xl border border-gray-300 bg-gray-50 px-5 py-4 text-lg text-gray-900 outline-none focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
      />
      {password && (
        <>
          <ResultBox title={masterMode ? '主密码建议' : '估算结果'}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <span>安全评级</span>
              <span className="font-bold text-gray-900 dark:text-white">{result.rating}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                className="bg-primary-600 h-full rounded-full transition-all"
                style={{ width: `${result.score}%` }}
              />
            </div>
            <p className="mt-4">估算破解时间：{result.timeLabel}</p>
            <p className="mt-2">{result.advice}</p>
          </ResultBox>
          {masterMode && (
            <ResultBox title="主密码检查项">
              <ul className="space-y-2">
                {checks.map((check) => (
                  <li key={check.label} className="flex items-start gap-2">
                    <span className={check.pass ? 'text-green-500' : 'text-yellow-500'}>
                      {check.pass ? '✓' : '!'}
                    </span>
                    <span>{check.label}</span>
                  </li>
                ))}
              </ul>
            </ResultBox>
          )}
        </>
      )}
    </ToolShell>
  )
}

function PinTool({ tool }: { tool: Tool }) {
  const [length, setLength] = useState(6)
  const [pin, setPin] = useState('')

  const generate = () => {
    let nextPin = ''
    for (let attempts = 0; attempts < 20; attempts += 1) {
      nextPin = generateFromCharset(length, '0123456789')
      if (!hasWeakPinPattern(nextPin)) break
    }
    setPin(nextPin)
    trackEvent('tool_generate', { tool: tool.slug, length })
  }

  return (
    <ToolShell tool={tool}>
      <label className="block">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">PIN 长度</span>
        <select
          value={length}
          onChange={(event) => setLength(Number(event.target.value))}
          className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        >
          {[4, 6, 8, 12].map((value) => (
            <option key={value} value={value}>
              {value} 位
            </option>
          ))}
        </select>
      </label>
      <button
        onClick={generate}
        className="bg-primary-600 hover:bg-primary-500 mt-6 w-full rounded-xl px-5 py-3 font-semibold text-white transition-colors"
      >
        生成 PIN
      </button>
      {pin && (
        <div className="mt-6">
          <CopyableOutput value={pin} />
        </div>
      )}
    </ToolShell>
  )
}

function SimpleGeneratorTool({ tool }: { tool: Tool }) {
  const [value, setValue] = useState('')

  const generate = () => {
    if (tool.toolType === 'wifi') {
      setValue(
        generateFromCharset(
          20,
          'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%_-+='
        )
      )
    } else {
      const answer = `${pickRandom(answerWords)}-${pickRandom(answerWords)}-${generateFromCharset(4, '23456789')}`
      setValue(answer)
    }
    trackEvent('tool_generate', { tool: tool.slug })
  }

  return (
    <ToolShell tool={tool}>
      <button
        onClick={generate}
        className="bg-primary-600 hover:bg-primary-500 w-full rounded-xl px-5 py-3 font-semibold text-white transition-colors"
      >
        {tool.toolType === 'wifi' ? '生成 Wi-Fi 密码' : '生成随机答案'}
      </button>
      {value && (
        <div className="mt-6">
          <CopyableOutput value={value} />
        </div>
      )}
      <ResultBox title="使用建议">
        {tool.toolType === 'wifi'
          ? '建议为家庭 Wi-Fi 使用至少 16 位随机密码。给访客使用时，可以单独开启访客网络。'
          : '安全问题答案不需要真实，只需要你能安全保存。把随机答案记录到密码管理器里，比填写真实生日或学校更安全。'}
      </ResultBox>
    </ToolShell>
  )
}

function ReuseRiskTool({ tool }: { tool: Tool }) {
  const [reusedAccounts, setReusedAccounts] = useState(3)
  const [importantAccounts, setImportantAccounts] = useState(1)
  const [hasEmailOrPayment, setHasEmailOrPayment] = useState(true)
  const result = calculateReuseRisk({ reusedAccounts, importantAccounts, hasEmailOrPayment })

  return (
    <ToolShell tool={tool}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            复用同一密码的账号数
          </span>
          <input
            type="number"
            min="0"
            max="50"
            value={reusedAccounts}
            onChange={(event) => setReusedAccounts(Number(event.target.value))}
            className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            其中重要账号数
          </span>
          <input
            type="number"
            min="0"
            max="20"
            value={importantAccounts}
            onChange={(event) => setImportantAccounts(Number(event.target.value))}
            className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          />
        </label>
      </div>
      <label className="mt-5 flex cursor-pointer items-center gap-3 text-gray-700 dark:text-gray-300">
        <input
          type="checkbox"
          checked={hasEmailOrPayment}
          onChange={(event) => setHasEmailOrPayment(event.target.checked)}
          className="text-primary-600 focus:ring-primary-500 h-5 w-5 rounded border-gray-300"
        />
        包含邮箱、支付或银行账号
      </label>
      <ResultBox title="风险评估">
        <div className="mb-3 flex items-center justify-between">
          <span>风险分数</span>
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            {result.score}/100
          </span>
        </div>
        <p className="font-semibold text-gray-900 dark:text-white">{result.level}</p>
        <p className="mt-2">{result.advice}</p>
      </ResultBox>
    </ToolShell>
  )
}

function AccountPriorityTool({ tool }: { tool: Tool }) {
  const [accountType, setAccountType] = useState('email')
  const result = getAccountPriority(accountType)

  return (
    <ToolShell tool={tool}>
      <label className="block">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">账号类型</span>
        <select
          value={accountType}
          onChange={(event) => setAccountType(event.target.value)}
          className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        >
          <option value="email">主邮箱</option>
          <option value="payment">支付/银行</option>
          <option value="social">社交账号</option>
          <option value="work">工作账号</option>
          <option value="cloud">云盘/照片</option>
          <option value="shopping">购物平台</option>
          <option value="entertainment">影音/游戏</option>
          <option value="forum">论坛/临时账号</option>
        </select>
      </label>
      <ResultBox title="保护优先级">
        <p className={`text-2xl font-bold ${result.color}`}>{result.level}</p>
        <p className="mt-3">{result.advice}</p>
      </ResultBox>
    </ToolShell>
  )
}

function ChecklistTool({ tool }: { tool: Tool }) {
  const items = tool.checklist || []
  const [answers, setAnswers] = useState<Record<string, boolean>>(
    () => Object.fromEntries(items.map((item) => [item, false])) as Record<string, boolean>
  )
  const progress = calculateChecklistProgress(answers)

  return (
    <ToolShell tool={tool}>
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300">
          <span>完成进度</span>
          <span>
            {progress.completed}/{progress.total}
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div
            className="bg-primary-600 h-full rounded-full transition-all"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <label
            key={item}
            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
              answers[item]
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700'
            }`}
          >
            <input
              type="checkbox"
              checked={answers[item]}
              onChange={(event) =>
                setAnswers((current) => ({ ...current, [item]: event.target.checked }))
              }
              className="text-primary-600 focus:ring-primary-500 mt-0.5 h-5 w-5 rounded border-gray-300"
            />
            <span className="text-gray-700 dark:text-gray-300">{item}</span>
          </label>
        ))}
      </div>

      <ResultBox title="下一步建议">
        {progress.percent === 100
          ? '这组检查项已经完成。建议把恢复码、重要账号和备份方式记录到可靠的本地密码管理器里。'
          : '优先处理还没勾选的项目，尤其是主邮箱、支付账号、两步验证和恢复方式。'}
      </ResultBox>
    </ToolShell>
  )
}

export default function SecurityToolRunner({ tool }: { tool: Tool }) {
  switch (tool.toolType) {
    case 'passphrase':
      return <PassphraseTool tool={tool} />
    case 'masterPassword':
      return <CrackTimeTool tool={tool} masterMode />
    case 'crackTime':
      return <CrackTimeTool tool={tool} />
    case 'pin':
      return <PinTool tool={tool} />
    case 'wifi':
    case 'securityAnswer':
      return <SimpleGeneratorTool tool={tool} />
    case 'reuseRisk':
      return <ReuseRiskTool tool={tool} />
    case 'accountPriority':
      return <AccountPriorityTool tool={tool} />
    case 'checklist':
      return <ChecklistTool tool={tool} />
    default:
      return <ChecklistTool tool={tool} />
  }
}
