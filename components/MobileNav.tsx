import Link from './Link'
import type { HeaderNavLink, LanguageSwitchLink } from '@/data/headerNavLinks'

interface MobileNavProps {
  navLinks: HeaderNavLink[]
  languageSwitch: LanguageSwitchLink
}

const MobileNav = ({ navLinks, languageSwitch }: MobileNavProps) => {
  return (
    <details className="relative sm:hidden">
      <summary
        aria-label="Toggle Menu"
        className="list-none rounded-sm [&::-webkit-details-marker]:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="hover:text-primary-500 dark:hover:text-primary-400 h-8 w-8 text-gray-900 dark:text-gray-100"
        >
          <path
            fillRule="evenodd"
            d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
            clipRule="evenodd"
          />
        </svg>
      </summary>
      <nav className="absolute top-12 right-0 z-50 w-56 rounded-xl bg-white p-3 text-left shadow-xl ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hover:text-primary-500 dark:hover:text-primary-400 block rounded-lg px-4 py-3 text-base font-semibold text-gray-900 dark:text-gray-100"
          >
            {link.title}
          </Link>
        ))}
        <div className="mt-2 border-t border-gray-200 pt-2 dark:border-gray-800">
          <Link
            href={languageSwitch.href}
            aria-label={languageSwitch.ariaLabel}
            className="hover:text-primary-500 dark:hover:text-primary-400 block rounded-lg px-4 py-3 text-base font-semibold text-gray-900 dark:text-gray-100"
          >
            {languageSwitch.title}
          </Link>
        </div>
      </nav>
    </details>
  )
}

export default MobileNav
