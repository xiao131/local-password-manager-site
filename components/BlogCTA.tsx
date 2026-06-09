import AppStoreButton from './AppStoreButton'

interface BlogCTAProps {
  source: string
}

export default function BlogCTA({ source }: BlogCTAProps) {
  const isEnglish = source.startsWith('en/')

  return (
    <aside className="not-prose my-10 border-y border-gray-200 py-8 dark:border-gray-800">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
            {isEnglish ? 'Keep passwords local on your iPhone' : '把账号密码留在 iPhone 本地'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400">
            {isEnglish
              ? 'Use Local Password Manager to store, search, and organize passwords without a cloud vault.'
              : '使用 Local Password Manager 本地保存、搜索和整理账号密码，无需建立云端密码库。'}
          </p>
        </div>
        <AppStoreButton
          text={isEnglish ? 'Download on the App Store' : 'App Store 免费下载'}
          source={source}
          eventName="blog_cta_click"
          className="shrink-0"
        />
      </div>
    </aside>
  )
}
