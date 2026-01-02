import Providers from '@/lib/Providers'

import ProtectedRoute from '@/protection/ProtectedRoute'
import type { Metadata } from 'next'
import DashboardRoot from './DashboardRoot'

export const metadata: Metadata = {
  title: 'MONASH Lite',
  description:
    'MONASH Lite is a dynamic eCommerce website designed to meet all your shopping needs...',
}

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <Providers>
      <html lang='en'>
        <body>
          <ProtectedRoute>
            <DashboardRoot>{children}</DashboardRoot>
          </ProtectedRoute>
        </body>
      </html>
    </Providers>
  )
}
