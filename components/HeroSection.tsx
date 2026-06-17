import AppStoreButton from './AppStoreButton'
import PrivacyBadge from './PrivacyBadge'
import Link from './Link'
import Image from 'next/image'

interface Props {
  title: string
  subtitle: string
  language?: 'zh' | 'en'
}

export default function HeroSection({ title, subtitle, language = 'zh' }: Props) {
  const isEnglish = language === 'en'
  const badgeFeatures = isEnglish
    ? ['Offline', 'AES-256', 'No Data Collected', 'iPhone']
    : undefined
  const primaryScreenshot = isEnglish
    ? '/static/images/app-screenshot-password-generator.webp'
    : '/static/images/app-screenshot-password-management.webp'
  const primaryAlt = isEnglish
    ? 'Local Password Manager password generator screenshot'
    : 'Local Password Manager App Screenshot'

  return (
    <div className="relative overflow-hidden pt-16 pb-32">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row lg:px-8">
        <div className="mx-auto max-w-2xl flex-shrink-0 text-center lg:mx-0 lg:max-w-xl lg:pt-8 lg:text-left">
          <div className="mb-6 flex justify-center lg:justify-start">
            <PrivacyBadge features={badgeFeatures} />
          </div>
          <h1 className="mt-10 text-3xl font-bold tracking-tight [overflow-wrap:anywhere] text-gray-900 sm:text-6xl dark:text-white">
            {title}
          </h1>
          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg dark:text-gray-400">
            {subtitle}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-x-6 gap-y-4 sm:flex-row lg:justify-start">
            <AppStoreButton
              text={language === 'zh' ? '在 App Store 免费下载' : 'Download on the App Store'}
              source={language === 'zh' ? 'hero_zh' : 'hero_en'}
            />
            {language === 'zh' && (
              <Link
                href="/blog"
                className="hover:text-primary-600 dark:hover:text-primary-400 text-base leading-6 font-semibold text-gray-900 transition-colors dark:text-gray-200"
              >
                查看密码安全指南 <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>

        {/* Real App Screenshot Mockup */}
        <div className="mx-auto mt-16 hidden max-w-2xl md:flex lg:mt-0 lg:mr-0 lg:ml-10 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="relative flex max-w-3xl flex-none items-center justify-center sm:max-w-5xl lg:max-w-none">
            {/* 主图：正面展示 */}
            <div className="relative z-10 w-[280px] overflow-hidden rounded-[2.5rem] border-[10px] border-gray-900 bg-gray-900 shadow-2xl ring-1 ring-gray-900/10 sm:w-[320px] dark:border-gray-800">
              <Image
                src={primaryScreenshot}
                alt={primaryAlt}
                width={600}
                height={1300}
                className="h-auto w-full object-cover"
                sizes="320px"
              />
            </div>

            {!isEnglish && (
              <div className="absolute top-8 left-20 -z-10 hidden w-[280px] rotate-[8deg] overflow-hidden rounded-[2.5rem] border-[10px] border-gray-800/60 bg-gray-900 opacity-70 shadow-xl transition-transform hover:rotate-6 sm:left-32 sm:w-[320px] md:block">
                <Image
                  src="/static/images/app-screenshot-password-generator.webp"
                  alt="Local Password Manager App Features"
                  width={600}
                  height={1300}
                  className="h-auto w-full object-cover"
                  sizes="320px"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
