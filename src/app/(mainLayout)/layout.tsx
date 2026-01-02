import Footer from '@/components/shared/footer/Footer'
import StickyMenuWrapper from '@/components/shared/navbar/StickyMenuWrapper'
import Providers from '@/lib/Providers'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MONASH Lite',
  description:
    'MONASH Lite is a dynamic eCommerce website designed to meet all your shopping needs...',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <nav>
            {/* <TopMenu /> */}
            <StickyMenuWrapper />
          </nav>

          <main>{children}</main>

          <footer>
            <Footer />
          </footer>
        </Providers>
      </body>
    </html>
  )
}
