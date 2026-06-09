import HeroSection from '@/components/HeroSection'
import AppStoreButton from '@/components/AppStoreButton'
import Link from '@/components/Link'
import { APP_FEATURES } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Local Password Manager for iPhone',
  description:
    'A local offline password manager for iPhone with AES-256 encryption, local storage, folders, tags, search, and a built-in password generator.',
  path: '/en',
  locale: 'en_US',
})

export default function EnglishPage() {
  return (
    <>
      <HeroSection
        title="Local Password Manager for iPhone"
        subtitle="A fully offline password manager with AES-256 encryption. Store, organize, and search your passwords locally on your iPhone. No internet connection required."
        language="en"
      />

      <section className="bg-gray-50/50 py-24 dark:bg-gray-900/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              Why Choose Us?
            </h2>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:max-w-4xl">
            <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {APP_FEATURES.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-x-3 rounded-2xl bg-white p-6 text-lg font-medium text-gray-900 shadow-sm ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-700"
                >
                  <svg
                    className="text-primary-500 h-6 w-6 flex-none"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-20 flex justify-center">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <AppStoreButton text="Download on the App Store" source="en_features" />
              <Link
                href="/en/blog"
                className="hover:text-primary-600 dark:hover:text-primary-400 text-base font-semibold text-gray-900 dark:text-gray-100"
              >
                Read password guides <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
