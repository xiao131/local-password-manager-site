'use client'

import { useState } from 'react'

const questions = [
  {
    id: 1,
    text: '你是否在多个不同的网站（如微信、邮箱、购物网站）使用同一个密码？',
    options: [
      { text: '是的，我几乎所有地方都用同一个密码', score: 0 },
      { text: '部分重要网站不同，不太重要的用同一个', score: 5 },
      { text: '不是，每个网站都有独立的密码', score: 10 },
    ],
  },
  {
    id: 2,
    text: '你的密码通常包含哪些字符？',
    options: [
      { text: '纯字母或纯数字（例如姓名拼音或生日）', score: 0 },
      { text: '字母加数字', score: 5 },
      { text: '大小写字母、数字和特殊符号', score: 10 },
    ],
  },
  {
    id: 3,
    text: '你平时把密码记录在哪里？',
    options: [
      { text: '脑子里（全靠记忆）', score: 2 },
      { text: '手机备忘录或纸质笔记本上', score: 4 },
      { text: '微信收藏或文件传输助手', score: 0 },
      { text: '专门的密码管理器软件（如 Local Password Manager）', score: 10 },
    ],
  },
  {
    id: 4,
    text: '你会定期更改重要的账号密码吗？',
    options: [
      { text: '从来不改，除非系统强制要求', score: 0 },
      { text: '想起来的时候偶尔会改', score: 5 },
      { text: '是的，我会定期修改核心账号的密码', score: 10 },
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
  }

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0)
  const maxScore = questions.length * 10
  const percent = (totalScore / maxScore) * 100

  let level = ''
  let advice = ''
  if (percent === 100) {
    level = '非常优秀 🏆'
    advice =
      '你的密码安全习惯非常好！请继续保持，推荐使用密码管理器来更轻松地管理你那复杂且唯一的密码。'
  } else if (percent >= 60) {
    level = '良好，但有提升空间 👍'
    advice =
      '你有一定的安全意识，但在某些细节上还需要改进。建议：不要在不同平台重复使用密码，使用专门的密码管理器来替代备忘录记录。'
  } else {
    level = '危险 ⚠️'
    advice =
      '你的账号处于高风险状态！极易受到撞库攻击或被熟人破解。强烈建议：立刻使用【密码生成器】为核心账号更换高强度密码，并下载 Local Password Manager 妥善保存。'
  }

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            账号安全自测清单
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            花 1 分钟时间，通过这 4 个问题测试你的账号密码管理习惯是否及格。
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
            <div className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">{level}</div>

            <div className="mb-8 rounded-2xl border border-gray-100 bg-gray-50 p-6 text-left dark:border-gray-700 dark:bg-gray-900">
              <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">专家建议：</h3>
              <p className="leading-relaxed text-gray-600 dark:text-gray-400">{advice}</p>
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
