import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'

export default function Footer() {
  return (
    <footer>
      <div className="mt-16 flex flex-col items-center">
        <div className="mb-3 flex space-x-4">
          {siteMetadata.email && (
            <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={6} />
          )}
        </div>
        <div className="mb-2 flex space-x-2 text-sm text-gray-500 dark:text-gray-400">
          <div>{siteMetadata.author}</div>
          <div>{` • `}</div>
          <div>{`© ${new Date().getFullYear()}`}</div>
          <div>{` • `}</div>
          <Link href="/">{siteMetadata.title.split('｜')[0]}</Link>
        </div>
        <div className="mb-8 flex space-x-4 text-sm text-gray-500 dark:text-gray-400">
          <Link href="/privacy" className="hover:text-primary-500">
            隐私政策
          </Link>
          <Link href="/terms" className="hover:text-primary-500">
            用户协议
          </Link>
        </div>
      </div>
    </footer>
  )
}
