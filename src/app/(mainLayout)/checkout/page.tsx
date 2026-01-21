import CheckoutCoordinator from '@/components/checkout/CheckoutCoordinator'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Secure Checkout | MONASH Lite',
  description:
    'Complete your purchase securely at MONASH Lite. Review your order, select your payment method, and enjoy a seamless shopping experience.',

  // চেকআউট পেজ সাধারণত সার্চ রেজাল্টে দেখানোর প্রয়োজন নেই (প্রাইভেসি এবং সিকিউরিটির জন্য)
  robots: {
    index: false,
    follow: false,
  },

  // সোশ্যাল মিডিয়া প্রিভিউ (যদি কেউ চেকআউট লিঙ্ক শেয়ার করে)
  openGraph: {
    title: 'Complete Your Purchase - MONASH Lite',
    description:
      'Finalize your order and enjoy fast delivery on your favorite items.',
    type: 'website',
  },
}

const CheckoutPage = () => {
  return (
    // 'main' ট্যাগ এবং 'role' প্রপার্টি ব্যবহার করা এসইও এবং অ্যাক্সেসিবিলিটির জন্য ভালো
    <main role="main" aria-label="Checkout Page" className="min-h-screen">
      <div className="container mx-auto py-8">
        <CheckoutCoordinator />
      </div>
    </main>
  )
}

export default CheckoutPage
