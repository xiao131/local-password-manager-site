import { APP_NAME, APP_TAGLINE_ZH } from '@/lib/constants'
import HeroSection from '@/components/HeroSection'
import FeatureCard from '@/components/FeatureCard'
import AppStoreButton from '@/components/AppStoreButton'
import StructuredData from '@/components/StructuredData'
import { buildFaqPageJsonLd } from '@/lib/structuredData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: `${APP_NAME}｜${APP_TAGLINE_ZH}`,
  description:
    'Local Password Manager 是一款 iPhone 本地离线密码管理器，支持 AES-256 加密、分类标签、全文搜索和密码生成器。无需联网，隐私优先。',
  path: '/',
})

const features = [
  {
    title: '完全离线使用',
    description: '无需网络连接，适合不想把密码上传到云端的用户。',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: '本地安全存储',
    description: '账号密码保存在设备本地，降低云端泄露风险。',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
        />
      </svg>
    ),
  },
  {
    title: 'AES-256 加密',
    description: '使用 AES-256 加密保护本地密码数据。',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
  },
  {
    title: '不收集数据',
    description: 'App Store 隐私信息显示开发者不收集用户数据。',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    title: '分类与标签管理',
    description: '支持文件夹、标签、收藏和排序，方便整理大量账号。',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
        />
      </svg>
    ),
  },
  {
    title: '内置密码生成器',
    description: '可以生成更强、更复杂的密码，减少重复使用弱密码。',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
]

const functions = [
  '保存网站、用户名、密码和备注',
  '文件夹分类',
  '标签管理',
  '收藏常用账号',
  '全文搜索',
  '多种排序方式',
  '安全密码生成器',
  '多语言界面',
]

const useCases = [
  '管理 App 账号密码',
  '保存网站登录信息',
  '整理家庭常用账号',
  '替代备忘录明文记录密码',
  '为不同网站生成不同密码',
]

const homepageFaqs = [
  {
    question: 'Local Password Manager 会把密码上传到云端吗？',
    answer:
      '不会。它面向本地离线管理，账号密码保存在 iPhone 本地；官网免费工具也在浏览器本地运行，不会上传密码内容。',
  },
  {
    question: '这款 App 适合什么人？',
    answer: '它适合主要在 iPhone 上管理个人账号，并且关注本地保存、离线使用和隐私边界的用户。',
  },
  {
    question: '是否支持云同步或团队共享？',
    answer:
      '第一版不提供云同步、团队共享或浏览器插件。如果你强依赖多设备自动同步，云端密码管理器可能更适合。',
  },
]

const homepageFAQPageJsonLd = buildFaqPageJsonLd(homepageFaqs)

export default async function Page() {
  return (
    <>
      <StructuredData data={homepageFAQPageJsonLd} />

      <HeroSection
        title="本地离线密码管理器"
        subtitle="在 iPhone 上安全保存和管理账号密码。无需联网，本地存储，AES-256 加密，隐私优先。"
        language="zh"
      />

      {/* Core Features */}
      <section className="bg-gray-50/50 py-24 dark:bg-gray-900/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              为什么选择 <span className="block sm:inline">Local Password Manager？</span>
            </h2>
            <p className="mx-auto mt-4 max-w-sm text-base text-gray-600 sm:max-w-none sm:text-lg dark:text-gray-400">
              专为注重隐私的用户设计，降低云端存储带来的泄露风险
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Functions & Use Cases */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <h3 className="mb-8 border-b pb-4 text-2xl font-bold text-gray-900 dark:border-gray-800 dark:text-white">
                🚀 核心功能
              </h3>
              <ul className="space-y-4">
                {functions.map((fn, index) => (
                  <li key={index} className="flex items-center text-gray-700 dark:text-gray-300">
                    <svg
                      className="mr-3 h-5 w-5 flex-shrink-0 text-green-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {fn}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-8 border-b pb-4 text-2xl font-bold text-gray-900 dark:border-gray-800 dark:text-white">
                💡 适用场景
              </h3>
              <ul className="space-y-4">
                {useCases.map((useCase, index) => (
                  <li key={index} className="flex items-center text-gray-700 dark:text-gray-300">
                    <svg
                      className="text-primary-500 mr-3 h-5 w-5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {useCase}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50/50 py-24 dark:bg-gray-900/10">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              常见问题
            </h2>
            <p className="mx-auto mt-4 max-w-sm text-base text-gray-600 sm:max-w-none sm:text-lg dark:text-gray-400">
              围绕本地保存、离线使用和适用边界的几个核心问题
            </p>
          </div>
          <dl className="mx-auto mt-12 max-w-3xl divide-y divide-gray-200 dark:divide-gray-800">
            {homepageFaqs.map((item) => (
              <div key={item.question} className="py-6">
                <dt className="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.question}
                </dt>
                <dd className="mt-3 leading-7 text-gray-600 dark:text-gray-400">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary-900 relative mx-4 mb-24 max-w-7xl overflow-hidden rounded-3xl py-24 sm:mx-8 lg:mx-auto dark:bg-gray-900">
        <div className="absolute inset-x-0 top-0 h-px bg-white/20"></div>
        <div className="absolute inset-x-8 bottom-0 h-px bg-white/10"></div>
        <div className="relative mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            不想把密码上传到云端？
          </h2>
          <p className="text-primary-100 mx-auto mt-6 max-w-xl text-lg leading-8 dark:text-gray-300">
            试试 {APP_NAME}，在 iPhone 本地管理你的账号密码。
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <AppStoreButton
              text="前往 App Store 下载"
              source="home_bottom_cta"
              className="!text-primary-900 hover:!text-primary-900 bg-white ring-1 ring-gray-200 ring-inset hover:bg-gray-50"
            />
          </div>
        </div>
      </section>
    </>
  )
}
