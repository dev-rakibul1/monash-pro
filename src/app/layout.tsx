import Providers from '@/lib/Providers'
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'MONASH Lite | Secure Business Management Portal',
    template: '%s | MONASH Lite',
  },
  description:
    'Access MONASH Lite, the all-in-one secure platform for streamlined business operations, real-time analytics, and efficient team collaboration.',
  keywords: [
    'business management',
    'SaaS portal',
    'MONASH Lite',
    'secure dashboard',
    'online shopping',
    'marketplace',
    'retail solutions',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
