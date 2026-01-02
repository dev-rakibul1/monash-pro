import Providers from '@/lib/Providers'
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MONASH Lite',
  description: 'MONASH Lite main layout page',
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
