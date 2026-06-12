'use client'

import { usePathname } from 'next/navigation'
import { getHeaderLocale, getHeaderNavLinks, getLanguageSwitchLink } from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'

export default function HeaderNav() {
  const pathname = usePathname() || '/'
  const locale = getHeaderLocale(pathname)
  const navLinks = getHeaderNavLinks(locale)
  const languageSwitch = getLanguageSwitchLink(locale)
  const homeHref = locale === 'en' ? '/en' : '/'

  return (
    <div className="flex min-w-0 items-center gap-3 leading-5 sm:gap-5">
      <div className="no-scrollbar hidden max-w-[calc(100vw-12rem)] min-w-0 items-center gap-x-4 overflow-x-auto sm:flex md:max-w-none lg:gap-x-7">
        {navLinks
          .filter((link) => link.href !== homeHref)
          .map((link) => (
            <Link
              key={`${locale}-${link.href}`}
              href={link.href}
              className="hover:text-primary-500 dark:hover:text-primary-400 m-1 shrink-0 font-medium whitespace-nowrap text-gray-900 dark:text-gray-100"
            >
              {link.title}
            </Link>
          ))}
      </div>
      <Link
        href={languageSwitch.href}
        aria-label={languageSwitch.ariaLabel}
        className="hover:text-primary-600 dark:hover:text-primary-400 hidden shrink-0 rounded-full border border-gray-200 px-3 py-1.5 text-sm font-semibold text-gray-900 transition-colors sm:inline-flex dark:border-gray-800 dark:text-gray-100"
      >
        {languageSwitch.title}
      </Link>
      <MobileNav navLinks={navLinks} languageSwitch={languageSwitch} />
    </div>
  )
}
