import { APP_NAME } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: `About ${APP_NAME}`,
  description:
    'Learn why Local Password Manager focuses on local storage, offline use, and privacy-first password management for iPhone.',
  path: '/en/about',
  locale: 'en_US',
})

export default function EnglishAboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-8">
      <article className="prose dark:prose-invert prose-primary lg:prose-lg max-w-none text-center sm:text-left">
        <h1>About {APP_NAME}</h1>
        <p className="lead">Why build a local password manager in a cloud-first world?</p>

        <p>
          Cloud password managers are convenient when you need automatic syncing across many
          devices. They also create a centralized vault that depends on hosted infrastructure,
          accounts, and network access.
        </p>

        <p>
          {APP_NAME} takes a simpler path for people who mainly manage passwords on their iPhone and
          prefer to keep sensitive account data local.
        </p>

        <h2>Local and Offline by Design</h2>
        <ul>
          <li>
            <strong>No hosted password vault:</strong> password data is stored on your device.
          </li>
          <li>
            <strong>AES-256-GCM:</strong> local password data is protected with strong encryption.
          </li>
          <li>
            <strong>Privacy first:</strong> App Store privacy information states that the developer
            does not collect user data.
          </li>
        </ul>

        <h2>Our Direction</h2>
        <p>
          We want to provide a clean, focused, and trustworthy local password management tool for
          people who value privacy and simple ownership of their password data.
        </p>
      </article>
    </div>
  )
}
