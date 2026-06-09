import CompareTable from '@/components/CompareTable'
import AppStoreButton from '@/components/AppStoreButton'
import { APP_NAME } from '@/lib/constants'

const items = [
  {
    feature: '数据控制权',
    productA: '✅ 100% 掌握在用户本地',
    productB: '❌ 必须信任第三方服务商',
  },
  { feature: '订阅费用', productA: '✅ 免费 / 一次性买断', productB: '❌ 昂贵的按月/按年订阅' },
  { feature: '跨设备同步', productA: '❌ 无（安全性最高）', productB: '✅ 自动跨平台同步（便利）' },
  {
    feature: '云端泄露风险',
    productA: '✅ 0 风险（根本没连网）',
    productB: '❌ 存在被黑客集中攻击的可能（如 LastPass 事件）',
  },
  {
    feature: '网络依赖',
    productA: '✅ 完全离线，无网也能看密码',
    productB: '⚠️ 首次登录或新设备必须有网',
  },
]

export default function CompareVsCloud() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            离线密码管理器 vs 云端密码管理器
          </h1>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            1Password、Bitwarden、LastPass
            等云端密码管理器提供了极致的多端同步便利。但是，将所有鸡蛋放在同一个篮子里，意味着一旦服务商遭遇黑客攻击，你的数据就会面临风险。如果你只用
            iPhone 并且对隐私有极高的要求，纯本地的离线密码管理器是更安全的选择。
          </p>
        </div>

        <CompareTable productAName={APP_NAME} productBName="云端同步密码管理器" items={items} />

        <div className="mt-16 rounded-3xl bg-gray-50 p-8 text-center sm:p-12 dark:bg-gray-900">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
            体验零网络请求的极致安全
          </h2>
          <AppStoreButton />
        </div>
      </div>
    </div>
  )
}
