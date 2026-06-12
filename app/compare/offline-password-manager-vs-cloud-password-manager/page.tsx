import Breadcrumbs from '@/components/Breadcrumbs'
import CompareTable from '@/components/CompareTable'
import AppStoreButton from '@/components/AppStoreButton'
import StructuredData from '@/components/StructuredData'
import { APP_NAME } from '@/lib/constants'
import { buildBreadcrumbListJsonLd } from '@/lib/structuredData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '离线密码管理器 vs 云端密码管理器',
  description:
    '了解离线密码管理器和云端密码管理器在本地保存、同步便利、网络依赖和云端风险上的差异。',
  path: '/compare/offline-password-manager-vs-cloud-password-manager',
})

const items = [
  {
    feature: '数据控制权',
    productA: '数据主要保存在用户设备本地',
    productB: '需要信任第三方服务商的云端系统',
  },
  {
    feature: '费用模式',
    productA: 'App Store 当前显示 Free',
    productB: '常见订阅制或免费增值模式',
  },
  { feature: '跨设备同步', productA: '无云端同步，适合单设备使用', productB: '支持多设备同步' },
  {
    feature: '云端泄露风险',
    productA: '降低云端集中存储带来的暴露风险',
    productB: '需要关注服务商和账号本身的安全状态',
  },
  {
    feature: '网络依赖',
    productA: '核心使用场景不依赖网络',
    productB: '登录、同步或新设备使用通常需要网络',
  },
]

const breadcrumbItems = [
  { name: '首页', path: '/' },
  { name: '密码管理方式对比', path: '/compare' },
  {
    name: '离线密码管理器 vs 云端密码管理器',
    path: '/compare/offline-password-manager-vs-cloud-password-manager',
  },
]

const breadcrumbJsonLd = buildBreadcrumbListJsonLd(breadcrumbItems)

export default function CompareVsCloud() {
  return (
    <>
      <StructuredData data={breadcrumbJsonLd} />
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="mb-12">
            <h1 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              离线密码管理器 vs 云端密码管理器
            </h1>
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              1Password、Bitwarden、LastPass
              等云端密码管理器提供了多端同步便利，但也意味着你需要信任服务商的云端安全和账号保护机制。如果你主要使用
              iPhone，并且更在意本地保存和离线使用，本地离线密码管理器可能更贴近你的需求。
            </p>
          </div>

          <CompareTable productAName={APP_NAME} productBName="云端同步密码管理器" items={items} />

          <div className="mt-16 rounded-3xl bg-gray-50 p-8 text-center sm:p-12 dark:bg-gray-900">
            <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
              把密码留在自己的 iPhone 本地
            </h2>
            <AppStoreButton eventName="compare_cta_click" source="compare_cloud" />
          </div>
        </div>
      </div>
    </>
  )
}
