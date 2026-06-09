import CompareTable from '@/components/CompareTable'
import AppStoreButton from '@/components/AppStoreButton'
import { APP_NAME } from '@/lib/constants'

const items = [
  { feature: '数据加密', productA: '✅ AES-256 金融级加密', productB: '❌ 明文存储（易被窥探）' },
  { feature: '离线能力', productA: '✅ 完全离线', productB: '✅ 离线，但可能会自动同步到云端' },
  {
    feature: '云端泄露风险',
    productA: '✅ 极低（不上传）',
    productB: '❌ 较高（iCloud/网盘一旦被黑即全部泄露）',
  },
  {
    feature: '搜索能力',
    productA: '✅ 专为密码优化的全文检索',
    productB: '⚠️ 基础文本搜索，结构混乱',
  },
  { feature: '密码生成', productA: '✅ 内置高强度密码生成器', productB: '❌ 只能靠自己想' },
  { feature: '分类与标签', productA: '✅ 灵活的文件夹和标签管理', productB: '⚠️ 基础的目录层级' },
]

export default function CompareVsNotes() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            本地密码管理器 vs 备忘录
          </h1>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            很多人习惯用手机自带的“备忘录”来记录账号密码，这确实很方便，但也极其危险。备忘录的文本通常是明文显示的，借手机给别人时容易被看到，且云同步功能会让密码面临云端泄露的风险。使用专门的本地密码管理器，可以兼顾安全与便利。
          </p>
        </div>

        <CompareTable productAName={APP_NAME} productBName="普通备忘录" items={items} />

        <div className="mt-16 rounded-3xl bg-gray-50 p-8 text-center sm:p-12 dark:bg-gray-900">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
            为了安全，是时候换用专业的密码管理器了
          </h2>
          <AppStoreButton />
        </div>
      </div>
    </div>
  )
}
