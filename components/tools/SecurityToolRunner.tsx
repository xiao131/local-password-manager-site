'use client'

import { useState } from 'react'
import Link from 'next/link'
import PrivacyBadge from '@/components/PrivacyBadge'
import { trackEvent } from '@/lib/analytics'
import {
  calculateChecklistProgress,
  calculateReuseRisk,
  calculateSeedPhraseStorageRisk,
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
  warningTitle?: string
  warningBody?: string
  demoPhrase?: string
  sections?: Array<{
    title: string
    body: string
  }>
}

type ToolLocale = 'zh' | 'en'

const uiText = {
  zh: {
    backToTools: '← 返回免费工具',
    defaultPrivacyFeatures: ['纯前端运行', '不上传数据'],
    copied: '已复制',
    copyResult: '复制结果',
    wordCount: '词语数量',
    wordUnit: '个词',
    separator: '分隔符',
    generatePassphrase: '生成密码短语',
    passwordLength: '密码长度',
    generatePassword: '生成密码',
    uppercase: '大写字母 (A-Z)',
    lowercase: '小写字母 (a-z)',
    numbers: '数字 (0-9)',
    symbols: '特殊符号 (!@#$%)',
    excludeAmbiguous: '排除易混淆字符 (0/O, 1/l)',
    passwordInput: '输入密码进行本地估算...',
    masterPasswordInput: '输入主密码进行本地检测...',
    masterAdvice: '主密码建议',
    estimateResult: '估算结果',
    rating: '安全评级',
    estimatedCrackTime: '估算破解时间',
    masterChecks: '主密码检查项',
    checks: [
      '至少 16 个字符',
      '包含大小写、数字或符号中的多种类型',
      '不包含明显连续数字或字母',
      '不使用生日、姓名、手机号等个人信息',
    ],
    pinLength: 'PIN 长度',
    digitUnit: '位',
    generatePin: '生成 PIN',
    generateWifi: '生成 Wi-Fi 密码',
    generateAnswer: '生成随机答案',
    usageAdvice: '使用建议',
    wifiAdvice: '建议为家庭 Wi-Fi 使用至少 16 位随机密码。给访客使用时，可以单独开启访客网络。',
    answerAdvice:
      '安全问题答案不需要真实，只需要你能安全保存。把随机答案记录到密码管理器里，比填写真实生日或学校更安全。',
    reusedAccounts: '复用同一密码的账号数',
    importantAccounts: '其中重要账号数',
    hasEmailOrPayment: '包含邮箱、支付或银行账号',
    riskAssessment: '风险评估',
    riskScore: '风险分数',
    accountType: '账号类型',
    accountOptions: {
      email: '主邮箱',
      payment: '支付/银行',
      social: '社交账号',
      work: '工作账号',
      cloud: '云盘/照片',
      shopping: '购物平台',
      entertainment: '影音/游戏',
      forum: '论坛/临时账号',
    },
    priorityResult: '保护优先级',
    progress: '完成进度',
    nextSteps: '下一步建议',
    allDone: '这组检查项已经完成。建议把恢复码、重要账号和备份方式记录到可靠的本地密码管理器里。',
    notDone: '优先处理还没勾选的项目，尤其是主邮箱、支付账号、两步验证和恢复方式。',
    securityChecklistQuestions: [
      {
        text: '你是否多个网站共用同一个密码？',
        options: [
          { text: '是的，我几乎所有地方都用同一个密码', score: 0 },
          { text: '部分重要网站不同，不太重要的用同一个', score: 5 },
          { text: '不是，每个网站都有独立的密码', score: 10 },
        ],
      },
      {
        text: '你的主邮箱是否开启了两步验证？',
        options: [
          { text: '没有开启，或者不确定', score: 0 },
          { text: '部分重要账号开启了', score: 5 },
          { text: '主邮箱和核心账号都已开启', score: 10 },
        ],
      },
      {
        text: '你是否仍在使用生日、手机号、姓名拼音作为密码？',
        options: [
          { text: '经常使用这类容易被猜到的信息', score: 0 },
          { text: '少数不重要账号还在使用', score: 5 },
          { text: '没有，我会使用随机或复杂密码', score: 10 },
        ],
      },
    ],
    completeQuestionsAlert: '请完成所有问题！',
    viewChecklistResult: '查看自测结果',
    yourSecurityScore: '你的安全评分：',
    expertAdvice: '专家建议：',
    retake: '重新测试',
    seedPhraseRiskQuestions: {
      hasScreenshot: '助记词是否以截图或照片形式保存在手机/电脑里？',
      inCloudDrive: '助记词是否保存在网盘、同步备忘录、邮箱或在线文档里？',
      sentInChat: '是否曾通过微信、短信、邮件或其他聊天工具发送过助记词？',
      hasPaperBackup: '是否有纸质或金属离线备份？',
      hasMultipleLocations: '是否有两个以上安全存放位置，避免单点丢失？',
      testedRecovery: '是否用空钱包或小额钱包做过恢复演练？',
    },
    yes: '是',
    no: '否',
    seedPhraseRiskResult: '助记词保存风险',
    showDemoPhrase: '显示公开测试样例',
    testOnlyWarning: '请勿用于接收或保存任何资产。',
  },
  en: {
    backToTools: '← Back to free tools',
    defaultPrivacyFeatures: ['Runs in browser', 'No data uploads'],
    copied: 'Copied',
    copyResult: 'Copy result',
    wordCount: 'Word count',
    wordUnit: 'words',
    separator: 'Separator',
    generatePassphrase: 'Generate passphrase',
    passwordLength: 'Password length',
    generatePassword: 'Generate password',
    uppercase: 'Uppercase letters (A-Z)',
    lowercase: 'Lowercase letters (a-z)',
    numbers: 'Numbers (0-9)',
    symbols: 'Symbols (!@#$%)',
    excludeAmbiguous: 'Exclude ambiguous characters (0/O, 1/l)',
    passwordInput: 'Enter a password for a local estimate...',
    masterPasswordInput: 'Enter a master password for a local check...',
    masterAdvice: 'Master password advice',
    estimateResult: 'Estimate result',
    rating: 'Security rating',
    estimatedCrackTime: 'Estimated crack time',
    masterChecks: 'Master password checks',
    checks: [
      'At least 16 characters',
      'Uses multiple character types',
      'Avoids obvious number or letter sequences',
      'Avoids birthdays, names, phone numbers, or other personal details',
    ],
    pinLength: 'PIN length',
    digitUnit: 'digits',
    generatePin: 'Generate PIN',
    generateWifi: 'Generate Wi-Fi password',
    generateAnswer: 'Generate random answer',
    usageAdvice: 'Usage advice',
    wifiAdvice:
      'Use at least 16 random characters for home Wi-Fi. For guests, consider a separate guest network.',
    answerAdvice:
      'Security answers do not need to be real. Store random answers in your password manager instead of using real birthdays or schools.',
    reusedAccounts: 'Accounts reusing the same password',
    importantAccounts: 'Important accounts among them',
    hasEmailOrPayment: 'Includes email, payment, or banking accounts',
    riskAssessment: 'Risk assessment',
    riskScore: 'Risk score',
    accountType: 'Account type',
    accountOptions: {
      email: 'Main email',
      payment: 'Payment or banking',
      social: 'Social account',
      work: 'Work account',
      cloud: 'Cloud storage or photos',
      shopping: 'Shopping account',
      entertainment: 'Streaming or gaming',
      forum: 'Forum or temporary account',
    },
    priorityResult: 'Protection priority',
    progress: 'Progress',
    nextSteps: 'Next steps',
    allDone:
      'This checklist is complete. Store recovery codes, important accounts, and backup details in a reliable local password manager.',
    notDone:
      'Handle unchecked items first, especially email, payment accounts, two-factor authentication, and recovery methods.',
    securityChecklistQuestions: [
      {
        text: 'Do you reuse the same password on multiple websites?',
        options: [
          { text: 'Yes, I use one password almost everywhere', score: 0 },
          { text: 'Important sites differ, less important sites reuse one', score: 5 },
          { text: 'No, every site has its own password', score: 10 },
        ],
      },
      {
        text: 'Does your main email have two-factor authentication enabled?',
        options: [
          { text: 'No, or I am not sure', score: 0 },
          { text: 'Some important accounts have it enabled', score: 5 },
          { text: 'My main email and core accounts have it enabled', score: 10 },
        ],
      },
      {
        text: 'Do you still use birthdays, phone numbers, or names in passwords?',
        options: [
          { text: 'I often use easy-to-guess personal details', score: 0 },
          { text: 'Only for a few low-importance accounts', score: 5 },
          { text: 'No, I use random or complex passwords', score: 10 },
        ],
      },
    ],
    completeQuestionsAlert: 'Please answer all questions.',
    viewChecklistResult: 'View result',
    yourSecurityScore: 'Your security score:',
    expertAdvice: 'Recommendation:',
    retake: 'Retake',
    seedPhraseRiskQuestions: {
      hasScreenshot: 'Is the seed phrase stored as a screenshot or photo on a phone or computer?',
      inCloudDrive:
        'Is the seed phrase stored in cloud drives, synced notes, email, or online documents?',
      sentInChat: 'Has the seed phrase ever been sent through chat, SMS, email, or messaging apps?',
      hasPaperBackup: 'Do you have a paper or metal offline backup?',
      hasMultipleLocations:
        'Do you have more than one safe location to avoid single-location loss?',
      testedRecovery: 'Have you tested recovery with an empty or small-value wallet?',
    },
    yes: 'Yes',
    no: 'No',
    seedPhraseRiskResult: 'Seed phrase storage risk',
    showDemoPhrase: 'Show public test sample',
    testOnlyWarning: 'Do not use this to receive or store any assets.',
  },
} as const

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

const englishPassphraseWords = [
  'river',
  'planet',
  'silver',
  'forest',
  'harbor',
  'canyon',
  'winter',
  'rocket',
  'garden',
  'signal',
  'violet',
  'paper',
  'orbit',
  'copper',
  'north',
  'saffron',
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

function ToolShell({
  tool,
  children,
  locale,
}: {
  tool: Tool
  children: React.ReactNode
  locale: ToolLocale
}) {
  const ui = uiText[locale]

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-10 text-center">
          <Link
            href={locale === 'en' ? '/en/tools' : '/tools'}
            className="text-primary-600 dark:text-primary-400 mb-6 inline-flex text-sm font-medium hover:underline"
          >
            {ui.backToTools}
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
            <PrivacyBadge features={tool.privacyFeatures || [...ui.defaultPrivacyFeatures]} />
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

function CopyableOutput({ value, locale }: { value: string; locale: ToolLocale }) {
  const [copied, setCopied] = useState(false)
  const ui = uiText[locale]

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
        {copied ? ui.copied : ui.copyResult}
      </button>
    </div>
  )
}

function PassphraseTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const [wordCount, setWordCount] = useState(5)
  const [separator, setSeparator] = useState('-')
  const [phrase, setPhrase] = useState('')
  const ui = uiText[locale]

  const generate = () => {
    const words = Array.from({ length: wordCount }, () =>
      pickRandom(locale === 'en' ? englishPassphraseWords : passphraseWords)
    )
    const suffix = generateFromCharset(2, '23456789')
    const nextPhrase = `${words.join(separator)}${separator}${suffix}`
    setPhrase(nextPhrase)
    trackEvent('tool_generate', { tool: tool.slug })
  }

  return (
    <ToolShell tool={tool} locale={locale}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {ui.wordCount}
          </span>
          <select
            value={wordCount}
            onChange={(event) => setWordCount(Number(event.target.value))}
            className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          >
            {[4, 5, 6, 7].map((value) => (
              <option key={value} value={value}>
                {locale === 'en' ? `${value} ${ui.wordUnit}` : `${value} ${ui.wordUnit}`}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {ui.separator}
          </span>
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
        {ui.generatePassphrase}
      </button>
      {phrase && (
        <div className="mt-6">
          <CopyableOutput value={phrase} locale={locale} />
        </div>
      )}
    </ToolShell>
  )
}

function CrackTimeTool({
  tool,
  locale,
  masterMode = false,
}: {
  tool: Tool
  locale: ToolLocale
  masterMode?: boolean
}) {
  const [password, setPassword] = useState('')
  const result = estimatePasswordCrackTime(password, locale)
  const ui = uiText[locale]
  const checks = [
    { label: ui.checks[0], pass: password.length >= 16 },
    {
      label: ui.checks[1],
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
      label: ui.checks[2],
      pass: !/(123|234|345|456|567|678|789|abc|qwe|asd)/i.test(password),
    },
    { label: ui.checks[3], pass: password.length > 0 },
  ]

  const handleBlur = () => {
    if (!password) return
    trackEvent('tool_check', { tool: tool.slug, rating: result.rating })
  }

  return (
    <ToolShell tool={tool} locale={locale}>
      <input
        type="text"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        onBlur={handleBlur}
        placeholder={masterMode ? ui.masterPasswordInput : ui.passwordInput}
        autoComplete="off"
        spellCheck={false}
        className="focus:ring-primary-500 w-full rounded-2xl border border-gray-300 bg-gray-50 px-5 py-4 text-lg text-gray-900 outline-none focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
      />
      {password && (
        <>
          <ResultBox title={masterMode ? ui.masterAdvice : ui.estimateResult}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <span>{ui.rating}</span>
              <span className="font-bold text-gray-900 dark:text-white">{result.rating}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div
                className="bg-primary-600 h-full rounded-full transition-all"
                style={{ width: `${result.score}%` }}
              />
            </div>
            <p className="mt-4">
              {ui.estimatedCrackTime}: {result.timeLabel}
            </p>
            <p className="mt-2">{result.advice}</p>
          </ResultBox>
          {masterMode && (
            <ResultBox title={ui.masterChecks}>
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

function PinTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const [length, setLength] = useState(6)
  const [pin, setPin] = useState('')
  const ui = uiText[locale]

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
    <ToolShell tool={tool} locale={locale}>
      <label className="block">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{ui.pinLength}</span>
        <select
          value={length}
          onChange={(event) => setLength(Number(event.target.value))}
          className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        >
          {[4, 6, 8, 12].map((value) => (
            <option key={value} value={value}>
              {locale === 'en' ? `${value} ${ui.digitUnit}` : `${value} ${ui.digitUnit}`}
            </option>
          ))}
        </select>
      </label>
      <button
        onClick={generate}
        className="bg-primary-600 hover:bg-primary-500 mt-6 w-full rounded-xl px-5 py-3 font-semibold text-white transition-colors"
      >
        {ui.generatePin}
      </button>
      {pin && (
        <div className="mt-6">
          <CopyableOutput value={pin} locale={locale} />
        </div>
      )}
    </ToolShell>
  )
}

function SimpleGeneratorTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const [value, setValue] = useState('')
  const ui = uiText[locale]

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
    <ToolShell tool={tool} locale={locale}>
      <button
        onClick={generate}
        className="bg-primary-600 hover:bg-primary-500 w-full rounded-xl px-5 py-3 font-semibold text-white transition-colors"
      >
        {tool.toolType === 'wifi' ? ui.generateWifi : ui.generateAnswer}
      </button>
      {value && (
        <div className="mt-6">
          <CopyableOutput value={value} locale={locale} />
        </div>
      )}
      <ResultBox title={ui.usageAdvice}>
        {tool.toolType === 'wifi' ? ui.wifiAdvice : ui.answerAdvice}
      </ResultBox>
    </ToolShell>
  )
}

function ReuseRiskTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const [reusedAccounts, setReusedAccounts] = useState(3)
  const [importantAccounts, setImportantAccounts] = useState(1)
  const [hasEmailOrPayment, setHasEmailOrPayment] = useState(true)
  const result = calculateReuseRisk(
    { reusedAccounts, importantAccounts, hasEmailOrPayment },
    locale
  )
  const ui = uiText[locale]

  return (
    <ToolShell tool={tool} locale={locale}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {ui.reusedAccounts}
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
            {ui.importantAccounts}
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
        {ui.hasEmailOrPayment}
      </label>
      <ResultBox title={ui.riskAssessment}>
        <div className="mb-3 flex items-center justify-between">
          <span>{ui.riskScore}</span>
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

function AccountPriorityTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const [accountType, setAccountType] = useState('email')
  const result = getAccountPriority(accountType, locale)
  const ui = uiText[locale]

  return (
    <ToolShell tool={tool} locale={locale}>
      <label className="block">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {ui.accountType}
        </span>
        <select
          value={accountType}
          onChange={(event) => setAccountType(event.target.value)}
          className="focus:ring-primary-500 mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:ring-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        >
          {Object.entries(ui.accountOptions).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <ResultBox title={ui.priorityResult}>
        <p className={`text-2xl font-bold ${result.color}`}>{result.level}</p>
        <p className="mt-3">{result.advice}</p>
      </ResultBox>
    </ToolShell>
  )
}

function ChecklistTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const items = tool.checklist || []
  const ui = uiText[locale]
  const [answers, setAnswers] = useState<Record<string, boolean>>(
    () => Object.fromEntries(items.map((item) => [item, false])) as Record<string, boolean>
  )
  const progress = calculateChecklistProgress(answers)

  return (
    <ToolShell tool={tool} locale={locale}>
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300">
          <span>{ui.progress}</span>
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

      <ResultBox title={ui.nextSteps}>
        {progress.percent === 100 ? ui.allDone : ui.notDone}
      </ResultBox>
    </ToolShell>
  )
}

function PasswordGeneratorTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(16)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(true)
  const ui = uiText[locale]
  const characterOptions = [
    { checked: includeUppercase, setChecked: setIncludeUppercase, label: ui.uppercase },
    { checked: includeLowercase, setChecked: setIncludeLowercase, label: ui.lowercase },
    { checked: includeNumbers, setChecked: setIncludeNumbers, label: ui.numbers },
    { checked: includeSymbols, setChecked: setIncludeSymbols, label: ui.symbols },
  ]

  const generate = () => {
    let charset = ''
    if (includeLowercase)
      charset += excludeAmbiguous ? 'abcdefghijkmnopqrstuvwxyz' : 'abcdefghijklmnopqrstuvwxyz'
    if (includeUppercase)
      charset += excludeAmbiguous ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (includeNumbers) charset += excludeAmbiguous ? '23456789' : '0123456789'
    if (includeSymbols)
      charset += excludeAmbiguous ? '!@#$%^&*_-+=?.,' : '!@#$%^&*()_+~`|}{[]:;?><,./-='

    if (!charset) {
      setPassword(locale === 'en' ? 'Choose at least one character type' : '请至少选择一种字符类型')
      return
    }

    setPassword(generateFromCharset(length, charset))
    trackEvent('tool_generate', { tool: tool.slug, length })
  }

  return (
    <ToolShell tool={tool} locale={locale}>
      {password && <CopyableOutput value={password} locale={locale} />}
      <div className="mt-8 space-y-6">
        <div>
          <div className="mb-3 flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300">
            <span>{ui.passwordLength}</span>
            <span className="text-primary-600 dark:text-primary-400">{length}</span>
          </div>
          <input
            type="range"
            min="8"
            max="64"
            value={length}
            onChange={(event) => setLength(Number(event.target.value))}
            className="accent-primary-600 h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 dark:bg-gray-700"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {characterOptions.map((option) => (
            <label key={option.label} className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={option.checked}
                onChange={(event) => option.setChecked(event.target.checked)}
                className="text-primary-600 focus:ring-primary-500 h-5 w-5 rounded border-gray-300"
              />
              <span className="text-gray-700 dark:text-gray-300">{option.label}</span>
            </label>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={excludeAmbiguous}
            onChange={(event) => setExcludeAmbiguous(event.target.checked)}
            className="text-primary-600 focus:ring-primary-500 h-5 w-5 rounded border-gray-300"
          />
          <span className="text-gray-700 dark:text-gray-300">{ui.excludeAmbiguous}</span>
        </label>
        <button
          onClick={generate}
          className="bg-primary-600 hover:bg-primary-500 w-full rounded-xl px-5 py-3 font-semibold text-white transition-colors"
        >
          {ui.generatePassword}
        </button>
      </div>
    </ToolShell>
  )
}

function StrengthCheckerTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  return <CrackTimeTool tool={tool} locale={locale} />
}

function SecurityChecklistTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const ui = uiText[locale]
  const questions = ui.securityChecklistQuestions
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResult, setShowResult] = useState(false)
  const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0)
  const maxScore = questions.length * 10
  const percent = (totalScore / maxScore) * 100
  const result =
    percent >= 80
      ? {
          level: locale === 'en' ? 'Low risk' : '低风险',
          advice:
            locale === 'en'
              ? 'Your password habits look strong. Keep using unique passwords and review unused accounts regularly.'
              : '你的账号密码管理习惯较好。建议继续保持不同账号使用不同密码，并定期整理不再使用的账号。',
        }
      : percent >= 50
        ? {
            level: locale === 'en' ? 'Medium risk' : '中等风险',
            advice:
              locale === 'en'
                ? 'You have some good habits, but password reuse, missing two-factor authentication, or plain-text records still need attention.'
                : '你已经有一定安全意识，但仍有可改进空间。建议优先处理重复密码、未开启两步验证和明文记录密码的问题。',
          }
        : {
            level: locale === 'en' ? 'High risk' : '高风险',
            advice:
              locale === 'en'
                ? 'Your account habits have clear risks. Start by changing email, payment, and social account passwords to unique strong passwords.'
                : '你的账号管理方式存在明显风险。建议先为邮箱、支付和社交账号更换不同的高强度密码，并使用本地密码管理器分类保存。',
          }

  const calculateResult = () => {
    if (Object.keys(answers).length < questions.length) {
      alert(ui.completeQuestionsAlert)
      return
    }
    setShowResult(true)
    trackEvent('tool_check', { tool: tool.slug, rating: result.level })
  }

  return (
    <ToolShell tool={tool} locale={locale}>
      {!showResult ? (
        <div className="space-y-6">
          {questions.map((question, questionIndex) => (
            <div key={question.text}>
              <h2 className="mb-4 font-semibold text-gray-900 dark:text-white">
                {questionIndex + 1}. {question.text}
              </h2>
              <div className="space-y-3">
                {question.options.map((option) => (
                  <label
                    key={option.text}
                    className={`flex cursor-pointer items-center rounded-xl border p-4 transition-all ${
                      answers[questionIndex] === option.score
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      value={option.score}
                      checked={answers[questionIndex] === option.score}
                      onChange={() =>
                        setAnswers((current) => ({ ...current, [questionIndex]: option.score }))
                      }
                      className="text-primary-600 focus:ring-primary-500 h-5 w-5 dark:bg-gray-800"
                    />
                    <span className="ml-3 text-gray-700 dark:text-gray-300">{option.text}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button
            onClick={calculateResult}
            className="bg-primary-600 hover:bg-primary-500 w-full rounded-xl py-4 text-lg font-bold text-white shadow-md transition-colors"
          >
            {ui.viewChecklistResult}
          </button>
        </div>
      ) : (
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-semibold text-gray-600 dark:text-gray-400">
            {ui.yourSecurityScore}
          </h2>
          <div className="text-primary-600 dark:text-primary-400 mb-6 text-6xl font-bold">
            {totalScore} <span className="text-2xl text-gray-400">/ {maxScore}</span>
          </div>
          <div className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
            {result.level}
          </div>
          <div className="mb-8 rounded-2xl border border-gray-100 bg-gray-50 p-6 text-left dark:border-gray-700 dark:bg-gray-900">
            <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">{ui.expertAdvice}</h3>
            <p className="leading-relaxed text-gray-600 dark:text-gray-400">{result.advice}</p>
          </div>
          <button
            onClick={() => {
              setShowResult(false)
              setAnswers({})
            }}
            className="text-primary-600 dark:text-primary-400 font-medium hover:underline"
          >
            {ui.retake}
          </button>
        </div>
      )}
    </ToolShell>
  )
}

function WarningBox({ title, body }: { title?: string; body?: string }) {
  if (!title && !body) return null

  return (
    <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900 dark:border-amber-400/30 dark:bg-amber-900/20 dark:text-amber-100">
      {title && <h2 className="mb-2 font-semibold">{title}</h2>}
      {body && <p className="leading-7">{body}</p>}
    </div>
  )
}

function SeedPhraseRiskTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const ui = uiText[locale]
  const [answers, setAnswers] = useState({
    hasScreenshot: false,
    inCloudDrive: false,
    sentInChat: false,
    hasPaperBackup: false,
    hasMultipleLocations: false,
    testedRecovery: false,
  })
  const result = calculateSeedPhraseStorageRisk(answers, locale)

  const entries = Object.entries(ui.seedPhraseRiskQuestions) as Array<
    [keyof typeof answers, string]
  >

  return (
    <ToolShell tool={tool} locale={locale}>
      <div className="space-y-4">
        {entries.map(([key, label]) => (
          <div key={key} className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
            <p className="mb-3 font-medium text-gray-900 dark:text-white">{label}</p>
            <div className="flex gap-3">
              {[true, false].map((value) => (
                <label
                  key={`${key}-${value}`}
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                    answers[key] === value
                      ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  <input
                    type="radio"
                    name={key}
                    checked={answers[key] === value}
                    onChange={() => setAnswers((current) => ({ ...current, [key]: value }))}
                    className="sr-only"
                  />
                  {value ? ui.yes : ui.no}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ResultBox title={ui.seedPhraseRiskResult}>
        <div className="mb-3 flex items-center justify-between">
          <span>{ui.riskScore}</span>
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

function EducationTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  return (
    <ToolShell tool={tool} locale={locale}>
      <WarningBox title={tool.warningTitle} body={tool.warningBody} />
      <div className="space-y-5">
        {(tool.sections || []).map((section) => (
          <section
            key={section.title}
            className="rounded-2xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-900/50"
          >
            <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">{section.title}</h2>
            <p className="leading-7 text-gray-600 dark:text-gray-400">{section.body}</p>
          </section>
        ))}
      </div>
    </ToolShell>
  )
}

function TestMnemonicDemoTool({ tool, locale }: { tool: Tool; locale: ToolLocale }) {
  const [visible, setVisible] = useState(false)
  const ui = uiText[locale]

  return (
    <ToolShell tool={tool} locale={locale}>
      <WarningBox title={tool.warningTitle} body={tool.warningBody} />
      <button
        onClick={() => {
          setVisible(true)
          trackEvent('tool_demo_reveal', { tool: tool.slug })
        }}
        className="bg-primary-600 hover:bg-primary-500 w-full rounded-xl px-5 py-3 font-semibold text-white transition-colors"
      >
        {ui.showDemoPhrase}
      </button>
      {visible && (
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 text-center font-mono text-lg leading-8 break-words text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white">
            {tool.demoPhrase}
          </div>
          <p className="text-center text-sm font-semibold text-rose-600 dark:text-rose-400">
            {ui.testOnlyWarning}
          </p>
        </div>
      )}
    </ToolShell>
  )
}

export default function SecurityToolRunner({
  tool,
  locale = 'zh',
}: {
  tool: Tool
  locale?: ToolLocale
}) {
  switch (tool.toolType) {
    case 'passwordGenerator':
      return <PasswordGeneratorTool tool={tool} locale={locale} />
    case 'passphrase':
      return <PassphraseTool tool={tool} locale={locale} />
    case 'strengthChecker':
      return <StrengthCheckerTool tool={tool} locale={locale} />
    case 'securityChecklist':
      return <SecurityChecklistTool tool={tool} locale={locale} />
    case 'masterPassword':
      return <CrackTimeTool tool={tool} locale={locale} masterMode />
    case 'crackTime':
      return <CrackTimeTool tool={tool} locale={locale} />
    case 'pin':
      return <PinTool tool={tool} locale={locale} />
    case 'wifi':
    case 'securityAnswer':
      return <SimpleGeneratorTool tool={tool} locale={locale} />
    case 'reuseRisk':
      return <ReuseRiskTool tool={tool} locale={locale} />
    case 'accountPriority':
      return <AccountPriorityTool tool={tool} locale={locale} />
    case 'checklist':
      return <ChecklistTool tool={tool} locale={locale} />
    case 'seedPhraseRisk':
      return <SeedPhraseRiskTool tool={tool} locale={locale} />
    case 'education':
      return <EducationTool tool={tool} locale={locale} />
    case 'testMnemonicDemo':
      return <TestMnemonicDemoTool tool={tool} locale={locale} />
    default:
      return <ChecklistTool tool={tool} locale={locale} />
  }
}
