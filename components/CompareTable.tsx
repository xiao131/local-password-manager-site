import { ReactNode } from 'react'

interface CompareItem {
  feature: string
  productA: ReactNode
  productB: ReactNode
}

interface Props {
  productAName: string
  productBName: string
  items: CompareItem[]
}

export default function CompareTable({ productAName, productBName, items }: Props) {
  return (
    <div className="mt-12 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
          <thead className="bg-gray-50/50 text-xs text-gray-700 uppercase dark:bg-gray-800/50 dark:text-gray-300">
            <tr>
              <th scope="col" className="w-1/3 px-6 py-4">
                特性
              </th>
              <th
                scope="col"
                className="text-primary-600 dark:text-primary-400 w-1/3 px-6 py-4 text-base font-bold"
              >
                {productAName}
              </th>
              <th
                scope="col"
                className="w-1/3 px-6 py-4 text-base font-bold text-gray-900 dark:text-white"
              >
                {productBName}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {items.map((item, index) => (
              <tr
                key={index}
                className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/20"
              >
                <th scope="row" className="px-6 py-5 font-medium text-gray-900 dark:text-white">
                  {item.feature}
                </th>
                <td className="bg-primary-50/30 dark:bg-primary-900/10 px-6 py-5 font-medium text-gray-900 dark:text-gray-200">
                  {item.productA}
                </td>
                <td className="px-6 py-5">{item.productB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
