import { APP_NAME } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: `Terms | ${APP_NAME}`,
  description: `Terms of use for ${APP_NAME}.`,
  path: '/en/terms',
  locale: 'en_US',
})

export default function EnglishTermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-8">
      <article className="prose dark:prose-invert prose-primary lg:prose-lg max-w-none">
        <h1>Terms</h1>
        <p>
          {APP_NAME} is provided as a local offline password management tool. You are responsible
          for keeping your device, access credentials, and backups safe.
        </p>
        <h2>Local Data</h2>
        <p>
          Since app data is stored locally, forgotten access credentials, deleted app data, or a
          lost device may make information unrecoverable.
        </p>
        <h2>Website Tools</h2>
        <p>
          Browser-based tools on this site are provided for general password safety education and
          local self-checks. They are not a substitute for professional security advice.
        </p>
      </article>
    </div>
  )
}
