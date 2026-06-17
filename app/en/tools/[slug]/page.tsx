import { notFound } from 'next/navigation'
import StructuredData from '@/components/StructuredData'
import SecurityToolRunner from '@/components/tools/SecurityToolRunner'
import { buildWebApplicationJsonLd } from '@/lib/structuredData'
import { getSecurityTool, securityTools } from '@/lib/securityToolsCatalog.mjs'
import { genPageMetadata } from 'app/seo'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return securityTools.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const tool = getSecurityTool(slug, 'en')

  if (!tool) return {}

  return genPageMetadata({
    title: `${tool.name} | Free Local Security Tool`,
    description: tool.description,
    path: tool.href,
    locale: 'en_US',
  })
}

export default async function EnglishDynamicToolPage({ params }: Props) {
  const { slug } = await params
  const tool = getSecurityTool(slug, 'en')

  if (!tool) notFound()

  const jsonLd = buildWebApplicationJsonLd({
    name: tool.name,
    description: tool.description,
    path: tool.href,
  })

  return (
    <>
      <StructuredData data={jsonLd} />
      <SecurityToolRunner tool={tool} locale="en" />
    </>
  )
}
