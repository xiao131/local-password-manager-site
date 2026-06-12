import StructuredData from '@/components/StructuredData'
import { buildWebApplicationJsonLd } from '@/lib/structuredData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '密码强度检测｜本地分析密码安全性',
  description:
    '在浏览器本地检测密码强度，评估长度、字符种类、常见弱密码、重复字符、连续数字和键盘序列。',
  path: '/tools/password-strength-checker',
})

const passwordStrengthCheckerJsonLd = buildWebApplicationJsonLd({
  name: '密码强度检测',
  description:
    '在浏览器本地检测密码强度，评估长度、字符种类、常见弱密码、重复字符、连续数字和键盘序列。',
  path: '/tools/password-strength-checker',
})

export default function PasswordStrengthCheckerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StructuredData data={passwordStrengthCheckerJsonLd} />
      {children}
    </>
  )
}
