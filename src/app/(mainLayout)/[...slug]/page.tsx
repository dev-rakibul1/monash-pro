import SingleCategoryPage from '@/components/MainPathClient/SingleCategoryPage' // ১. নাম ঠিক করা হলো
import { Metadata } from 'next'

type PageProps = {
  params: Promise<{ slug?: string[] }>
}

/**
 * 🔥 Dynamic SEO Metadata Generation
 */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params

  // স্লাগ অ্যারে থেকে শেষ অংশটি নেওয়া (যাতে প্যারেন্ট ক্যাটাগরি থাকলেও সমস্যা না হয়)
  const rawPath = slug?.[slug.length - 1] || 'Category'

  const pageTitle = rawPath
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return {
    title: `${pageTitle} | MONASH Lite`,
    description: `Browse the best collection of ${pageTitle} at MONASH Lite.`,
    openGraph: {
      title: `${pageTitle} Online Shopping`,
      url: `https://www.monashlite.com/${slug?.join('/')}`,
      type: 'website',
    },
    alternates: {
      canonical: `/${slug?.join('/')}`,
    },
  }
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params

  // স্লাগ না থাকলে ডিফল্ট হ্যান্ডেল করা বা 404 পেজে পাঠানো উচিত
  if (!slug || slug.length === 0) {
    return <div>Category not found</div>
  }

  const categorySlug = slug[slug.length - 1] // স্ট্রিং বের করা হলো

  return (
    <main id="main-content" role="main">
      {/* ২. Props সঠিকভাবে অবজেক্ট আকারে পাঠানো হলো */}
      <SingleCategoryPage params={{ slug: categorySlug }} />
    </main>
  )
}
