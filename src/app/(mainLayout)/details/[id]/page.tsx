import HomeDetails from '@/components/home/homeDetails/HomeDetails'
import { Metadata } from 'next'

type IProps = {
  params: Promise<{
    id: string
  }>
}

/**
 * 🔥 Dynamic Metadata for Product SEO
 * এই ফাংশনটি প্রোডাক্টের ID অনুযায়ী টাইটেল এবং ডেসক্রিপশন জেনারেট করবে।
 */
export async function generateMetadata({ params }: IProps): Promise<Metadata> {
  const { id } = await params

  // এখানে আপনি আপনার API থেকে প্রোডাক্টের ডাটা ফেচ করতে পারেন।
  // উদাহরণস্বরূপ: const product = await getProductById(id);

  return {
    title: `Buy Product ${id} | MONASH Lite`, // এখানে প্রোডাক্টের আসল নাম ব্যবহার করা উচিত
    description: `Get the best price on product ${id} at MONASH Lite. High-quality items, secure checkout, and fast delivery on all electronics and fashion products.`,
    openGraph: {
      title: `Buy Product ${id} Online | MONASH Lite`,
      description: `Shop the latest trends. Exclusive deals on product ${id}.`,
      type: 'article', // প্রোডাক্ট পেজের জন্য article বা website ব্যবহার করা হয়
      url: `https://www.monashlite.com/product/${id}`,
      images: [
        {
          url: `/api/og?id=${id}`, // প্রোডাক্টের মেইন ইমেজটি এখানে দেওয়া উচিত
          width: 800,
          height: 600,
          alt: `Product ${id} Image`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Product ${id} | MONASH Lite`,
      description: 'Check out this amazing product on MONASH Lite!',
    },
  }
}

const HomeProductDetails = async ({ params }: IProps) => {
  const { id } = await params

  return (
    // Semantic HTML wrapper for SEO
    <main
      role="main"
      aria-label="Product Details Page"
      className="min-h-screen"
    >
      <section className="container mx-auto px-4 py-8">
        <HomeDetails id={id} />
      </section>
    </main>
  )
}

export default HomeProductDetails
