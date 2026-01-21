import MainPathClient from '@/components/MainPathClient/MainPathClient'
import { Metadata } from 'next'

type PageProps = {
  params: Promise<{ slug?: string[] }>
}

/**
 * 🔥 Dynamic SEO Metadata Generation
 * This ensures each category or path has a unique title and description for Google.
 */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params

  // Clean up the slug for display (e.g., "mens-fashion" -> "Mens Fashion")
  const rawPath = slug?.[slug.length - 1] || 'Category'
  const pageTitle = rawPath
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return {
    title: `${pageTitle} | MONASH Lite`,
    description: `Browse the best collection of ${pageTitle} at MONASH Lite. Discover high-quality products, competitive prices, and fast shipping on all orders.`,
    openGraph: {
      title: `${pageTitle} Online Shopping | MONASH Lite`,
      description: `Shop ${pageTitle} online at MONASH Lite. High quality guaranteed.`,
      url: `https://www.monashlite.com/${slug?.join('/')}`,
      type: 'website',
    },
    // Prevent duplicate content issues
    alternates: {
      canonical: `/${slug?.join('/')}`,
    },
  }
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const categorySlug = slug?.[slug.length - 1]

  return (
    // Wrap in a main tag for semantic HTML/SEO
    <main id="main-content" role="main">
      <MainPathClient categorySlug={categorySlug} />
    </main>
  )
}
