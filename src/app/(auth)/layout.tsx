import Providers from '@/lib/Providers'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MONASH Lite',
  description:
    'Monash Lite is a dynamic eCommerce website designed to meet all your shopping needs...',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <Providers>
      <html lang='en'>
        <body>
          <main>{children}</main>
        </body>
      </html>
    </Providers>
  )
}
