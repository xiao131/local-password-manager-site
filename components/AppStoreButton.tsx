import { APP_STORE_URL } from '@/lib/constants'

interface Props {
  text?: string
  className?: string
  source?: string
  eventName?: string
  /**
   * 按钮配色变体。
   * - `primary`（默认）：蓝底白字，用于浅色/白色父容器。
   * - `light`：白底深蓝字，用于深色父容器（如首页底部 CTA）。
   *
   * 不要用 className 里的 `!important` 去覆盖文字色：组件自带的 hover 文字色
   * 与外部 `!important` 规则特异性相同，最终由 CSS 生成顺序决定胜负，不可靠。
   * 需要白底变体时请用 variant="light"，由组件内部成套控制颜色。
   */
  variant?: 'primary' | 'light'
}

const PRIMARY_CLASSES =
  'bg-primary-600 hover:bg-primary-500 !text-white visited:!text-white hover:!text-white focus-visible:!text-white'

const LIGHT_CLASSES =
  'bg-white ring-1 ring-gray-200 ring-inset hover:bg-gray-100 !text-primary-900 visited:!text-primary-900 hover:!text-primary-900 focus-visible:!text-primary-900'

export default function AppStoreButton({
  text = 'App Store 免费下载',
  className = '',
  source = 'app_store_button',
  eventName,
  variant = 'primary',
}: Props) {
  const variantClasses = variant === 'light' ? LIGHT_CLASSES : PRIMARY_CLASSES
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-analytics-event="app_store_click"
      data-analytics-extra-event={eventName}
      data-analytics-source={source}
      className={`inline-flex items-center justify-center rounded-xl px-8 py-3.5 text-base font-semibold shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 ${variantClasses} ${className}`}
    >
      <svg className="mr-2 h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16.365 2.05c-.068-.008-.135-.015-.205-.015-1.745 0-3.528 1.134-4.57 2.454-.95.12-2.195.626-3.084 1.341-1.01.812-1.77 1.944-2.146 3.197.892.42 1.93.655 3.018.655.845 0 1.66-.145 2.417-.417.472-1.22.955-2.274 1.603-3.134 1.09-1.442 2.624-2.39 4.14-2.731-.383-.872-1.026-1.616-1.84-2.13-.538-.34-.848-.525-1.353-.8-.328-.18-.696-.324-1.085-.42H16.365Zm1.16 3.085c.34-.055.696-.084 1.055-.084 3.738 0 6.786 2.87 6.786 6.425s-3.048 6.425-6.786 6.425c-3.536 0-6.43-2.585-6.75-5.96-.068.012-.135.016-.205.016-1.574 0-3.023-.593-4.14-1.564-.816.697-1.83 1.114-2.923 1.114-1.206 0-2.316-.445-3.175-1.183-1.012-1.168-1.517-2.723-1.517-4.417 0-1.724.512-3.328 1.543-4.512C2.457 1.186 3.593.75 4.825.75c1.08 0 2.083.398 2.88 1.066.86-.714 1.95-1.144 3.125-1.144.526 0 1.033.084 1.512.235A6.592 6.592 0 0 1 17.525 5.135Z" />
        <path d="M12 21.5c-5.247 0-9.5-4.253-9.5-9.5S6.753 2.5 12 2.5s9.5 4.253 9.5 9.5-4.253 9.5-9.5 9.5Zm0-17.5c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8Z" />
      </svg>
      {text}
    </a>
  )
}
