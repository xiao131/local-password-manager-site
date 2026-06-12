import StructuredData from '@/components/StructuredData'
import { buildWebApplicationJsonLd } from '@/lib/structuredData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '账号安全自测清单｜检查密码管理习惯',
  description:
    '通过 6 个问题检查账号密码管理习惯，识别重复密码、弱密码、明文记录和两步验证缺失等风险。',
  path: '/tools/account-security-checklist',
})

const accountSecurityChecklistJsonLd = buildWebApplicationJsonLd({
  name: '账号安全自测清单',
  description:
    '通过 6 个问题检查账号密码管理习惯，识别重复密码、弱密码、明文记录和两步验证缺失等风险。',
  path: '/tools/account-security-checklist',
})

export default function AccountSecurityChecklistLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <StructuredData data={accountSecurityChecklistJsonLd} />
      {children}
    </>
  )
}
