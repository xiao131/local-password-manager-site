'use client'

import { useState } from 'react'
import { trackEvent } from '@/lib/analytics'

const questions = [
  {
    id: 1,
    text: '你是否多个网站共用同一个密码？',
    options: [
      { text: '是的，我几乎所有地方都用同一个密码', score: 0 },
      { text: '部分重要网站不同，不太重要的用同一个', score: 5 },
      { text: '不是，每个网站都有独立的密码', score: 10 },
    ],
  },
  {
    id: 2,
    text: '你的主邮箱是否开启了两步验证？',
    options: [
      { text: '没有开启，或者不确定', score: 0 },
      { text: '部分重要账号开启了', score: 5 },
      { text: '主邮箱和核心账号都已开启', score: 10 },
    ],
  },
  {
    id: 3,
    text: '你是否仍在使用生日、手机号、姓名拼音作为密码？',
    options: [
      { text: '经常使用这类容易被猜到的信息', score: 0 },
      { text: '少数不重要账号还在使用', score: 5 },
      { text: '没有，我会使用随机或复杂密码', score: 10 },
    ],
  },
  {
    id: 4,
    text: '你是否把密码明文保存在备忘录或聊天记录里？',
    options: [
      { text: '是的，很多密码都这样保存', score: 0 },
      { text: '少量不重要账号这样保存', score: 5 },
      { text: '没有，密码会放在专门工具或离线安全位置', score: 10 },
    ],
  },
  {
    id: 5,
    text: '你是否定期整理不再使用的账号？',
    options: [
      { text: '从不整理，也不知道哪些账号还在用', score: 0 },
      { text: '偶尔整理重要账号', score: 5 },
      { text: '会定期关闭或清理不用的账号', score: 10 },
    ],
  },
  {
    id: 6,
    text: '你是否为支付、邮箱、社交账号设置了不同密码？',
    options: [
      { text: '没有，核心账号也有共用密码', score: 0 },
      { text: '部分核心账号不同', score: 5 },
      { text: '是的，核心账号都使用不同密码', score: 10 },
    ],
  },
]

export default function SecurityChecklist() {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResult, setShowResult] = useState(false)

  const handleSelect = (questionId: number, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }))
  }

  const calculateResult = () => {
    if (Object.keys(answers).length < questions.length) {
      alert('请完成所有问题！')
      return
    }
    setShowResult(true)
    trackEvent('security_checklist_complete', { risk: result.level })
  }

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0)
  const maxScore = questions.length * 10
  const percent = (totalScore / maxScore) * 100

  const result =
    percent >= 80
      ? {
          level: '低风险',
          advice:
            '你的账号密码管理习惯较好。建议继续保持不同账号使用不同密码，并定期整理不再使用的账号。',
        }
      : percent >= 50
        ? {
            level: '中等风险',
            advice:
              '你已经有一定安全意识，但仍有可改进空间。建议优先处理重复密码、未开启两步验证和明文记录密码的问题。',
          }
        : {
            level: '高风险',
            advice:
              '你的账号管理方式存在明显风险。建议先为邮箱、支付和社交账号更换不同的高强度密码，并使用本地密码管理器分类保存。',
          }

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            账号安全自测清单
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            花 1 分钟时间，通过这 6 个问题测试你的账号密码管理习惯是否及格。
          </p>
        </div>

        {!showResult ? (
          <div className="space-y-8">
            {questions.map((q, idx) => (
              <div
                key={q.id}
                className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-8 dark:bg-gray-800 dark:ring-gray-700"
              >
                <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">
                  {idx + 1}. {q.text}
                </h3>
                <div className="space-y-3">
                  {q.options.map((opt, oIdx) => (
                    <label
                      key={oIdx}
                      className={`flex cursor-pointer items-center rounded-xl border p-4 transition-all ${answers[q.id] === opt.score ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700'}`}
                    >
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={opt.score}
                        checked={answers[q.id] === opt.score}
                        onChange={() => handleSelect(q.id, opt.score)}
                        className="text-primary-600 focus:ring-primary-500 h-5 w-5 dark:bg-gray-800"
                      />
                      <span className="ml-3 text-gray-700 dark:text-gray-300">{opt.text}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={calculateResult}
              className="bg-primary-600 hover:bg-primary-500 w-full rounded-xl py-4 text-lg font-bold text-white shadow-md transition-colors"
            >
              查看自测结果
            </button>
          </div>
        ) : (
          <div className="rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-gray-200 sm:p-12 dark:bg-gray-800 dark:ring-gray-700">
            <h2 className="mb-2 text-2xl font-semibold text-gray-600 dark:text-gray-400">
              你的安全评分：
            </h2>
            <div className="text-primary-600 dark:text-primary-400 mb-6 text-6xl font-bold">
              {totalScore} <span className="text-2xl text-gray-400">/ {maxScore}</span>
            </div>
            <div className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
              {result.level}
            </div>

            <div className="mb-8 rounded-2xl border border-gray-100 bg-gray-50 p-6 text-left dark:border-gray-700 dark:bg-gray-900">
              <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">专家建议：</h3>
              <p className="leading-relaxed text-gray-600 dark:text-gray-400">{result.advice}</p>
            </div>

            <button
              onClick={() => {
                setShowResult(false)
                setAnswers({})
              }}
              className="text-primary-600 dark:text-primary-400 font-medium hover:underline"
            >
              重新测试
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
