import Link from 'next/link'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '密码管理方式对比',
  description:
    '对比本地密码管理器、备忘录、浏览器密码管理器和云端密码管理器，选择更适合自己的密码保存方式。',
  path: '/compare',
})

const comparisons = [
  {
    title: '本地密码管理器 vs 备忘录',
    description: '把密码存在备忘录里真的安全吗？了解两者的核心差异。',
    href: '/compare/local-password-manager-vs-notes',
  },
  {
    title: '本地密码管理器 vs 浏览器保存密码',
    description: '浏览器自动填充很方便，但它适合作为密码库吗？哪个更适合普通用户？',
    href: '/compare/local-password-manager-vs-browser-password-manager',
  },
  {
    title: '离线密码管理器 vs 云端密码管理器',
    description: '主流的 1Password 等云端同步软件，和无网络的本地应用该怎么选？',
    href: '/compare/offline-password-manager-vs-cloud-password-manager',
  },
]

export default function ComparePage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            密码管理方式对比
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            我们为您对比几种常见的密码管理方案，帮助您选择更适合自己的方式。
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20">
          <div className="divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-900">
            {comparisons.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group block p-6 transition-colors hover:bg-gray-50 sm:p-8 dark:hover:bg-gray-800/50"
              >
                <div className="flex items-center justify-between">
                  <div className="pr-8">
                    <h3 className="group-hover:text-primary-600 dark:group-hover:text-primary-400 text-lg font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                  <div className="group-hover:text-primary-600 dark:group-hover:text-primary-400 flex-shrink-0 text-gray-400">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
