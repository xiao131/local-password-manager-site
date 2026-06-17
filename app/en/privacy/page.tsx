import { APP_NAME } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: `Privacy Policy | ${APP_NAME}`,
  description: `Privacy policy for ${APP_NAME}, a local offline iPhone password manager.`,
  path: '/en/privacy',
  locale: 'en_US',
})

export default function EnglishPrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-8">
      <article className="prose dark:prose-invert prose-primary lg:prose-lg max-w-none">
        <h1>Privacy Policy</h1>
        <p>
          {APP_NAME} is designed as a local offline password manager. Password data is stored on
          your device and is not uploaded to our servers.
        </p>
        <h2>Data Collection</h2>
        <ul>
          <li>No account registration is required.</li>
          <li>Passwords saved in the app are not uploaded to a server.</li>
          <li>The website tools run locally in your browser where applicable.</li>
        </ul>
        <h2>Your Responsibility</h2>
        <p>
          Because the product is local and offline, keeping your device, master password, and any
          backups safe is essential.
        </p>
      </article>
    </div>
  )
}
