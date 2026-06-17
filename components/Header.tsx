'use client'

import siteMetadata from '@/data/siteMetadata'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { getHeaderLocale } from '@/data/headerNavLinks'
import Link from './Link'
import HeaderNav from './HeaderNav'

const Header = () => {
  const pathname = usePathname() || '/'
  const locale = getHeaderLocale(pathname)
  const homeHref = locale === 'en' ? '/en' : '/'
  let headerClass =
    'flex w-full items-center justify-between bg-white py-8 dark:bg-gray-950 sm:py-10'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50'
  }

  return (
    <header className={headerClass}>
      <Link href={homeHref} aria-label={siteMetadata.headerTitle}>
        <div className="flex items-center justify-between">
          <div className="mr-3">
            <Image
              src={siteMetadata.siteLogo}
              alt={siteMetadata.headerTitle}
              width={36}
              height={36}
              className="rounded-lg"
            />
          </div>
          {typeof siteMetadata.headerTitle === 'string' ? (
            <div className="hidden h-6 text-2xl font-semibold sm:block">
              {siteMetadata.headerTitle}
            </div>
          ) : (
            siteMetadata.headerTitle
          )}
        </div>
      </Link>
      <HeaderNav />
    </header>
  )
}

export default Header
