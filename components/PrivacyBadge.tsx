interface Props {
  features?: string[]
}

const defaultFeatures = ['离线使用', 'AES-256 加密', '不收集数据', 'iPhone']

export default function PrivacyBadge({ features = defaultFeatures }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-xs flex-wrap items-center justify-center gap-2 sm:max-w-none sm:gap-3">
      {features.map((feature, index) => (
        <span
          key={index}
          className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 ring-1 ring-green-600/20 ring-inset sm:px-3 sm:text-sm dark:bg-green-900/30 dark:text-green-300 dark:ring-green-400/20"
        >
          {feature === '离线使用' || feature === 'Offline' ? '✈️ ' : ''}
          {feature === 'AES-256 加密' || feature === 'AES-256' ? '🔐 ' : ''}
          {feature === '不收集数据' || feature === 'No Data Collected' ? '🛡️ ' : ''}
          {feature === 'iPhone' ? '📱 ' : ''}
          {feature}
        </span>
      ))}
    </div>
  )
}
