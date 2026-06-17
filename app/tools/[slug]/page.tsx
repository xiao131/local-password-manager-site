import { notFound } from 'next/navigation'
import StructuredData from '@/components/StructuredData'
import SecurityToolRunner from '@/components/tools/SecurityToolRunner'
import { buildWebApplicationJsonLd } from '@/lib/structuredData'
import { dynamicSecurityTools, getSecurityTool } from '@/lib/securityToolsCatalog.mjs'
import { genPageMetadata } from 'app/seo'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return dynamicSecurityTools.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const tool = getSecurityTool(slug)

  if (!tool || tool.dynamic === false) return {}

  return genPageMetadata({
    title: `${tool.name}｜免费本地安全工具`,
    description: tool.description,
    path: tool.href,
  })
}

export default async function DynamicToolPage({ params }: Props) {
  const { slug } = await params
  const tool = getSecurityTool(slug)

  if (!tool || tool.dynamic === false) notFound()

  const jsonLd = buildWebApplicationJsonLd({
    name: tool.name,
    description: tool.description,
    path: tool.href,
  })

  return (
    <>
      <StructuredData data={jsonLd} />
      <SecurityToolRunner tool={tool} />
    </>
  )
}
