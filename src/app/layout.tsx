import FontManager from '@/components/shared/FontManager'
import { LanguageProvider } from '@/context/LanguageContext'
import Providers from '@/lib/Providers'
import type { Metadata } from 'next'
import { Hind_Siliguri, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const hindSiliguri = Hind_Siliguri({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['bengali'],
})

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
      <body className={inter.className}>
        <Providers>
            <LanguageProvider>
                <FontManager
                    englishFont={inter.className}
                    banglaFont={hindSiliguri.className}
                />
                {children}
            </LanguageProvider>
        </Providers>
      </body>
    </html>
  )
}
