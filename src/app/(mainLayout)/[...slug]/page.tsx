// app/[...slug]/page.tsx

import MainPathClient from '@/components/MainPathClient/MainPathClient'

type PageProps = {
  params: Promise<{ slug?: string[] }>
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const categorySlug = slug?.[slug.length - 1]

  return <MainPathClient categorySlug={categorySlug} />
}
