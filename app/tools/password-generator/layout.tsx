import StructuredData from '@/components/StructuredData'
import { buildWebApplicationJsonLd } from '@/lib/structuredData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '密码生成器｜本地生成高强度随机密码',
  description:
    '在浏览器本地使用 crypto.getRandomValues 生成高强度随机密码，支持长度、大小写、数字、特殊符号和排除易混淆字符。',
  path: '/tools/password-generator',
})

const passwordGeneratorJsonLd = buildWebApplicationJsonLd({
  name: '安全密码生成器',
  description:
    '在浏览器本地使用 crypto.getRandomValues 生成高强度随机密码，支持自定义长度、字符类型和排除易混淆字符。',
  path: '/tools/password-generator',
})

export default function PasswordGeneratorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StructuredData data={passwordGeneratorJsonLd} />
      {children}
    </>
  )
}
