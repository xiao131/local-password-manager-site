import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Compare Password Management Options',
  description:
    'Compare local password managers, notes apps, browser-saved passwords, and cloud password managers.',
  path: '/en/compare',
  locale: 'en_US',
})

const comparisons = [
  {
    title: 'Local Password Manager vs Notes',
    description:
      'Notes apps are convenient, but they are not designed to be long-term password vaults.',
    href: '/en/blog/is-it-safe-to-store-passwords-in-notes',
  },
  {
    title: 'Offline Password Manager vs Cloud Password Manager',
    description:
      'Cloud managers are strong for sync. Offline managers are simpler and keep the vault local.',
    href: '/en/blog/offline-password-manager-vs-cloud-password-manager',
  },
  {
    title: 'What Is an Offline Password Manager?',
    description:
      'Understand how local storage changes the tradeoff between convenience, control, and privacy.',
    href: '/en/blog/what-is-an-offline-password-manager',
  },
]

export default function EnglishComparePage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Compare Password Management Options
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Compare common ways to store passwords and choose the approach that fits your privacy
            and convenience needs.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20">
          <div className="divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-900">
            {comparisons.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group block p-6 transition-colors hover:bg-gray-50 sm:p-8 dark:hover:bg-gray-800/50"
              >
                <div className="flex items-center justify-between">
                  <div className="pr-8">
                    <h2 className="group-hover:text-primary-600 dark:group-hover:text-primary-400 text-lg font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                  <div className="group-hover:text-primary-600 dark:group-hover:text-primary-400 flex-shrink-0 text-gray-400">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
