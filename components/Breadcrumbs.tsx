import Link from 'next/link'
import type { BreadcrumbItem } from '@/lib/structuredData'

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="面包屑" className="mb-8 text-sm text-gray-500 dark:text-gray-400">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={item.path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span className="text-gray-700 dark:text-gray-200">{item.name}</span>
              ) : (
                <Link
                  href={item.path}
                  className="transition-colors hover:text-gray-900 dark:hover:text-white"
                >
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
