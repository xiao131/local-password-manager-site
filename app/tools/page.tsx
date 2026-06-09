import { APP_NAME } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '免费密码安全工具',
  description:
    '使用本地运行的密码生成器、密码强度检测和账号安全自测清单。工具不会将密码内容上传到服务器。',
  path: '/tools',
})

const tools = [
  {
    name: '安全密码生成器',
    description: '在浏览器本地生成高强度、复杂的随机密码，支持自定义规则。',
    href: '/tools/password-generator',
    icon: '🔑',
    color:
      'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-900/30 dark:text-blue-300 dark:ring-blue-400/20',
  },
  {
    name: '密码强度检测',
    description:
      '检测你的密码安全性，包含长度、字符种类及常见弱密码分析。纯本地运行，不上传密码内容。',
    href: '/tools/password-strength-checker',
    icon: '🛡️',
    color:
      'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/30 dark:text-green-300 dark:ring-green-400/20',
  },
  {
    name: '账号安全自测清单',
    description: '通过几个简单的问题，评估你目前的账号密码管理方式是否存在风险。',
    href: '/tools/account-security-checklist',
    icon: '✅',
    color:
      'bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-900/30 dark:text-purple-300 dark:ring-purple-400/20',
  },
]

export default function ToolsPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            免费密码安全工具
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-base text-gray-600 sm:max-w-none sm:text-lg dark:text-gray-400">
            所有工具均在您的浏览器本地运行，不会将密码内容上传到服务器。
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {tools.map((tool) => (
            <a
              key={tool.name}
              href={tool.href}
              className="flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200 transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800 dark:ring-gray-700"
            >
              <div
                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ring-1 ring-inset ${tool.color}`}
              >
                {tool.icon}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                {tool.name}
              </h3>
              <p className="flex-1 text-gray-600 dark:text-gray-400">{tool.description}</p>
              <div className="text-primary-600 dark:text-primary-400 mt-6 flex items-center font-semibold">
                立即使用{' '}
                <span aria-hidden="true" className="ml-1">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
