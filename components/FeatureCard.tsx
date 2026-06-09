import { ReactNode } from 'react'

interface Props {
  title: string
  description: string
  icon?: ReactNode
}

export default function FeatureCard({ title, description, icon }: Props) {
  return (
    <div className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md dark:bg-gray-900 dark:ring-gray-800">
      {icon && (
        <div className="bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400 mb-4 flex h-12 w-12 items-center justify-center rounded-xl">
          {icon}
        </div>
      )}
      <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
      <p className="leading-relaxed text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}
