import Providers from '@/lib/Providers'
import type { Metadata, Viewport } from 'next'
import '../globals.css'

export const metadata: Metadata = {
  // Title Template: This automatically formats sub-page titles
  //  "Login | MONASH LITE"
  title: {
    default: 'MONASH LITE | Your One-Stop eCommerce Destination',
    template: '%s | MONASH LITE',
  },
  description:
    'Discover MONASH LITE, a dynamic eCommerce platform offering a premium shopping experience. Explore high-quality products, secure payments, and fast delivery tailored to your needs.',
  keywords: [
    'eCommerce',
    'online shopping',
    'MONASH LITE',
    'deals',
    'secure checkout',
  ],
  authors: [{ name: 'MONASH LITE Team' }],
  creator: 'MONASH LITE',
  publisher: 'MONASH LITE',

  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.monashlite.com', // Replace with your actual domain
    siteName: 'MONASH LITE',
    title: 'MONASH LITE | Dynamic eCommerce Experience',
    description:
      'Shop the latest trends with MONASH LITE. Secure, fast, and reliable eCommerce for everyone.',
    images: [
      {
        url: '/og-image.jpg', // Place an image in your public folder
        width: 1200,
        height: 630,
        alt: 'MONASH LITE Shopping',
      },
    ],
  },

  // Twitter Metadata
  twitter: {
    card: 'summary_large_image',
    title: 'MONASH LITE | Premium eCommerce',
    description: 'The best shopping experience at your fingertips.',
    images: ['/og-image.jpg'],
  },

  // Search Engine Crawling
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

// Viewport settings are separated in modern Next.js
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
      <body className="antialiased">
        <Providers>
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  )
}
