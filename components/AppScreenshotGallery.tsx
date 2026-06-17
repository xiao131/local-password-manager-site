import Image from './Image'
import { appScreenshots } from '@/data/appScreenshots'

export default function AppScreenshotGallery({ language = 'zh' }: { language?: 'zh' | 'en' }) {
  const isEnglish = language === 'en'

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            {isEnglish ? 'Real App Store Screenshots' : 'App Store 真实产品截图'}
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-base text-gray-600 sm:max-w-xl sm:text-lg dark:text-gray-400">
            {isEnglish
              ? 'Preview password management, folders, tags, and password generation screens.'
              : '预览密码管理、分类整理、标签和密码生成等核心界面。'}
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {appScreenshots.map((screenshot) => (
            <figure key={screenshot.src} className="min-w-0">
              <div className="overflow-hidden rounded-2xl bg-gray-100 shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
                <Image
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={600}
                  height={1300}
                  sizes="(min-width: 1024px) 160px, (min-width: 640px) 30vw, 45vw"
                  className="aspect-[6/13] h-auto w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">
                {isEnglish ? screenshot.titleEn : screenshot.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
