import CheckoutCoordinator from '@/components/checkout/CheckoutCoordinator'

import { Metadata } from 'next'

// ✅ METADATA GOES HERE (Server Side)
export const metadata: Metadata = {
  title: 'Secure Checkout | MONASH Lite',
  description: 'Complete your purchase securely.',
  robots: {
    index: false, // Keep checkout out of Google
    follow: false,
  },
}

const CheckoutPage = () => {
  return (
    <main role="main" aria-label="Checkout Page" className="min-h-screen">
      <div className="container mx-auto py-8">
        {/* ✅ WE WRAP THE CONTENT WITH THE CLIENT GUARD */}
        <CheckoutCoordinator />
      </div>
    </main>
  )
}

export default CheckoutPage
