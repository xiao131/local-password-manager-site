export type HeaderLocale = 'zh' | 'en'

export type HeaderNavLink = {
  href: string
  title: string
}

export type LanguageSwitchLink = HeaderNavLink & {
  ariaLabel: string
}

const headerNavLinks: Record<HeaderLocale, HeaderNavLink[]> = {
  zh: [
    { href: '/', title: '首页' },
    { href: '/tools', title: '免费工具' },
    { href: '/blog', title: '文章' },
    { href: '/compare', title: '对比' },
    { href: '/download', title: '下载' },
    { href: '/about', title: '关于' },
  ],
  en: [
    { href: '/en', title: 'Home' },
    { href: '/en/tools', title: 'Tools' },
    { href: '/en/blog', title: 'Articles' },
    { href: '/en/compare', title: 'Compare' },
    { href: '/en/download', title: 'Download' },
    { href: '/en/about', title: 'About' },
  ],
}

const languageSwitchLinks: Record<HeaderLocale, LanguageSwitchLink> = {
  zh: {
    href: '/en',
    title: 'EN',
    ariaLabel: 'Switch to English',
  },
  en: {
    href: '/',
    title: '中文',
    ariaLabel: '切换到中文',
  },
}

export function getHeaderLocale(pathname: string): HeaderLocale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh'
}

export function getHeaderNavLinks(locale: HeaderLocale) {
  return headerNavLinks[locale]
}

export function getLanguageSwitchLink(locale: HeaderLocale) {
  return languageSwitchLinks[locale]
}

export default headerNavLinks.zh
