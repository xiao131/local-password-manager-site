import Breadcrumbs from '@/components/Breadcrumbs'
import CompareTable from '@/components/CompareTable'
import AppStoreButton from '@/components/AppStoreButton'
import StructuredData from '@/components/StructuredData'
import { APP_NAME } from '@/lib/constants'
import { buildBreadcrumbListJsonLd } from '@/lib/structuredData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '本地密码管理器 vs 浏览器保存密码',
  description:
    '对比本地密码管理器和浏览器密码管理器在整理方式、自动填充、独立保护和使用场景上的差异。',
  path: '/compare/local-password-manager-vs-browser-password-manager',
})

const items = [
  {
    feature: '跨设备同步',
    productA: '❌ 无（纯本地，防泄露）',
    productB: '✅ 支持不同设备登录同步',
  },
  {
    feature: '自动填充',
    productA: '以独立 App 记录、搜索和复制为主',
    productB: '浏览器内自动填充更方便',
  },
  {
    feature: '独立安全性',
    productA: '✅ 独立 App 和主密码保护',
    productB: '⚠️ 依赖浏览器登录状态，电脑借人容易泄露',
  },
  {
    feature: '整理方式',
    productA: '支持文件夹、标签、收藏等本地整理方式',
    productB: '主要按浏览器账号和站点记录组织',
  },
  { feature: '专注度', productA: '✅ 专为管理密码而生', productB: '⚠️ 只是浏览器的附属功能' },
]

const breadcrumbItems = [
  { name: '首页', path: '/' },
  { name: '密码管理方式对比', path: '/compare' },
  {
    name: '本地密码管理器 vs 浏览器保存密码',
    path: '/compare/local-password-manager-vs-browser-password-manager',
  },
]

const breadcrumbJsonLd = buildBreadcrumbListJsonLd(breadcrumbItems)

export default function CompareVsBrowser() {
  return (
    <>
      <StructuredData data={breadcrumbJsonLd} />
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />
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
            <AppStoreButton eventName="compare_cta_click" source="compare_browser" />
          </div>
        </div>
      </div>
    </>
  )
}
