import Footer from '@/components/shared/footer/Footer'
import StickyMenuWrapper from '@/components/shared/navbar/StickyMenuWrapper'
import Providers from '@/lib/Providers'
import type { Metadata, Viewport } from 'next'
import '../globals.css'

export const metadata: Metadata = {
  // Title Template: সাব-পেজগুলোতে অটোমেটিক "Page Name | MONASH Lite" দেখাবে
  title: {
    default: 'MONASH Lite | Your Trusted Online Shopping Destination',
    template: '%s | MONASH Lite',
  },
  description:
    'Discover MONASH Lite, a premium eCommerce platform for all your lifestyle needs. Shop high-quality products with secure payments, fast shipping, and exceptional customer service.',
  keywords: [
    'eCommerce',
    'online shopping',
    'MONASH Lite',
    'best deals',
    'secure checkout',
  ],
  authors: [{ name: 'MONASH Lite Team' }],

  // Open Graph: Facebook, LinkedIn এ শেয়ার করার জন্য
  openGraph: {
    title: 'MONASH Lite | Shop the Latest Trends',
    description:
      'Explore our wide range of products and experience seamless online shopping.',
    url: 'https://www.monashlite.com',
    siteName: 'MONASH Lite',
    images: [
      {
        url: '/og-banner.jpg', // Public ফোল্ডারে একটি ব্যানার ইমেজ রাখুন
        width: 1200,
        height: 630,
        alt: 'MONASH Lite Shop Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  // Twitter (X) কার্ড
  twitter: {
    card: 'summary_large_image',
    title: 'MONASH Lite | Premium eCommerce Experience',
    description: 'Quality products delivered to your doorstep.',
    images: ['/og-banner.jpg'],
  },

  // Search Engine Crawling
  robots: {
    index: true,
    follow: true,
  },
}

// থিম কালার এবং রেসপন্সিভনেস এর জন্য Viewport
export const viewport: Viewport = {
  themeColor: '#1a2a6c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-blue-100">
        <Providers>
          <nav>
            <StickyMenuWrapper />
          </nav>

          <main className="min-h-screen">{children}</main>

          <Footer />
        </Providers>
      </body>
    </html>
  )
}
