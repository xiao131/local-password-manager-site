import AppStoreButton from '@/components/AppStoreButton'
import { APP_NAME } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: `下载 ${APP_NAME}｜iPhone 本地离线密码管理器`,
  description:
    '下载 Local Password Manager，在 iPhone 本地离线保存、分类和搜索账号密码。App Store 当前显示为 Free。',
  path: '/download',
})

export default function DownloadPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
          获取 <span className="block sm:inline">Local Password</span>
          <span className="block sm:inline"> Manager</span>
        </h1>

        <div className="relative mb-12 overflow-hidden rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-200 sm:p-12 dark:bg-gray-900 dark:ring-gray-800">
          <div className="bg-primary-500 absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full opacity-10 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 h-24 w-24 rounded-full bg-green-500 opacity-10 blur-2xl"></div>

          <dl className="mb-12 grid grid-cols-1 gap-x-8 gap-y-6 border-b border-gray-100 pb-12 text-left sm:grid-cols-2 dark:border-gray-800">
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">产品名</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                {APP_NAME}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">平台</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                iPhone
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">价格</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">Free</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">系统要求</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                iOS 15.6 or later
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">分类</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                Utilities
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">大小</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                约 7 MB
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">语言</dt>
              <dd className="mt-1 text-base text-gray-900 dark:text-gray-100">
                支持
                English、简体中文、繁体中文、日语、韩语、德语、俄语、西班牙语、法语、意大利语、葡萄牙语、泰语、越南语
              </dd>
            </div>
          </dl>

          <AppStoreButton
            text="在 App Store 免费下载"
            source="download_page"
            className="w-full px-12 py-4 text-lg sm:w-auto"
          />
        </div>

        <div className="rounded-r-xl border-l-4 border-yellow-400 bg-yellow-50 p-6 text-left dark:bg-yellow-900/30">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-6 w-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-bold text-yellow-800 dark:text-yellow-200">
                重要安全提醒
              </h3>
              <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                <p>
                  {APP_NAME} 是一款<strong>本地离线</strong>
                  密码管理器。请务必妥善保管你的设备和主密码。如果你忘记访问密码或丢失设备，由于没有云端同步功能，本地数据可能无法恢复。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
