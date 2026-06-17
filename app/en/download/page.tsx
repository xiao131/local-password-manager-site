import AppStoreButton from '@/components/AppStoreButton'
import AppScreenshotGallery from '@/components/AppScreenshotGallery'
import { APP_NAME } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: `Download ${APP_NAME} for iPhone`,
  description:
    'Download Local Password Manager to store, organize, search, and generate passwords locally on your iPhone.',
  path: '/en/download',
  locale: 'en_US',
})

export default function EnglishDownloadPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
          Download <span className="block sm:inline">Local Password</span>
          <span className="block sm:inline"> Manager</span>
        </h1>

        <div className="relative mb-12 overflow-hidden rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-200 sm:p-12 dark:bg-gray-900 dark:ring-gray-800">
          <dl className="mb-12 grid grid-cols-1 gap-x-8 gap-y-6 border-b border-gray-100 pb-12 text-left sm:grid-cols-2 dark:border-gray-800">
            {[
              ['Product', APP_NAME],
              ['Platform', 'iPhone'],
              ['Price', 'Free'],
              ['System Requirement', 'iOS 15.6 or later'],
              ['Category', 'Utilities'],
              ['Size', 'About 7 MB'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</dt>
                <dd className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {value}
                </dd>
              </div>
            ))}
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Languages</dt>
              <dd className="mt-1 text-base text-gray-900 dark:text-gray-100">
                English, Simplified Chinese, Traditional Chinese, Japanese, Korean, German, Russian,
                Spanish, French, Italian, Portuguese, Thai, and Vietnamese
              </dd>
            </div>
          </dl>

          <AppStoreButton
            text="Download on the App Store"
            source="en_download_page"
            className="w-full px-12 py-4 text-lg sm:w-auto"
          />
        </div>

        <div className="rounded-r-xl border-l-4 border-yellow-400 bg-yellow-50 p-6 text-left dark:bg-yellow-900/30">
          <h2 className="text-sm font-bold text-yellow-800 dark:text-yellow-200">
            Important Safety Note
          </h2>
          <p className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
            {APP_NAME} is a local offline password manager. Keep your device and master password
            safe. Without cloud sync, forgotten access credentials or a lost device may make local
            data unrecoverable.
          </p>
        </div>
      </div>
      <AppScreenshotGallery language="en" />
    </div>
  )
}
