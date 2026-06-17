import { APP_NAME } from '@/lib/constants'
import { securityToolCategories } from '@/lib/securityToolsCatalog.mjs'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '免费密码安全工具',
  description:
    '使用本地运行的密码生成器、密码强度检测、主密码检测、密码复用风险计算器、两步验证清单和账号安全自测工具。工具不会将密码内容上传到服务器。',
  path: '/tools',
})

export default function ToolsPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-primary-600 dark:text-primary-400 text-sm font-semibold">
            {APP_NAME} 免费工具
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            免费密码安全工具
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-400">
            所有工具均在您的浏览器本地运行，不会将密码、账号内容或自测结果上传到服务器。
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {securityToolCategories.map((category) => (
            <section key={category.id} aria-labelledby={`${category.id}-heading`}>
              <div className="mb-6 max-w-3xl">
                <h2
                  id={`${category.id}-heading`}
                  className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
                >
                  {category.title}
                </h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {category.tools.map((tool) => (
                  <a
                    key={tool.slug}
                    href={tool.href}
                    className="flex min-h-[15rem] flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-gray-800 dark:ring-gray-700"
                  >
                    <div
                      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-2xl ring-1 ring-inset ${tool.color}`}
                    >
                      {tool.icon}
                    </div>
                    <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                      {tool.name}
                    </h3>
                    <p className="flex-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
                      {tool.description}
                    </p>
                    <div className="text-primary-600 dark:text-primary-400 mt-5 flex items-center text-sm font-semibold">
                      立即使用
                      <span aria-hidden="true" className="ml-1">
                        →
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
