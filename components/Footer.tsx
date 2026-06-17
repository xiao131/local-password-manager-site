'use client'

import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'
import { usePathname } from 'next/navigation'
import { getHeaderLocale } from '@/data/headerNavLinks'

export default function Footer() {
  const pathname = usePathname() || '/'
  const locale = getHeaderLocale(pathname)
  const isEnglish = locale === 'en'
  const homeHref = isEnglish ? '/en' : '/'
  const privacyHref = isEnglish ? '/en/privacy' : '/privacy'
  const termsHref = isEnglish ? '/en/terms' : '/terms'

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
          <Link href={homeHref}>{siteMetadata.title.split('｜')[0]}</Link>
        </div>
        <div className="mb-8 flex space-x-4 text-sm text-gray-500 dark:text-gray-400">
          <Link href={privacyHref} className="hover:text-primary-500">
            {isEnglish ? 'Privacy Policy' : '隐私政策'}
          </Link>
          <Link href={termsHref} className="hover:text-primary-500">
            {isEnglish ? 'Terms' : '用户协议'}
          </Link>
        </div>
      </div>
    </footer>
  )
}
