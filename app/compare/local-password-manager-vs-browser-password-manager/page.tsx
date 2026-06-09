import CompareTable from '@/components/CompareTable'
import AppStoreButton from '@/components/AppStoreButton'
import { APP_NAME } from '@/lib/constants'

const items = [
  {
    feature: '跨设备同步',
    productA: '❌ 无（纯本地，防泄露）',
    productB: '✅ 支持不同设备登录同步',
  },
  {
    feature: '自动填充',
    productA: '⚠️ 支持 iOS 密码自动填充（需开启）',
    productB: '✅ 浏览器内无缝自动填充',
  },
  {
    feature: '独立安全性',
    productA: '✅ 独立 App 和主密码保护',
    productB: '⚠️ 依赖浏览器登录状态，电脑借人容易泄露',
  },
  {
    feature: '数据导出',
    productA: '✅ 随时导出为加密或明文文件',
    productB: '⚠️ 某些浏览器导出功能受限或步骤繁琐',
  },
  { feature: '专注度', productA: '✅ 专为管理密码而生', productB: '⚠️ 只是浏览器的附属功能' },
]

export default function CompareVsBrowser() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            本地密码管理器 vs 浏览器保存密码
          </h1>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            大多数浏览器（如 Chrome,
            Safari）都自带了保存密码的功能，这对普通用户来说非常便利。但是，如果你的电脑或手机处于未锁屏状态被他人使用，他们可以轻易登录你的所有账号，甚至在浏览器设置里查看明文密码。对于核心账号，使用独立加锁的密码管理器是更稳妥的选择。
          </p>
        </div>

        <CompareTable productAName={APP_NAME} productBName="浏览器密码管理器" items={items} />

        <div className="mt-16 rounded-3xl bg-gray-50 p-8 text-center sm:p-12 dark:bg-gray-900">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
            将核心账号放进独立保险箱
          </h2>
          <AppStoreButton />
        </div>
      </div>
    </div>
  )
}
