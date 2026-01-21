import Providers from '@/lib/Providers'
import ProtectedRoute from '@/protection/ProtectedRoute'
import type { Metadata, Viewport } from 'next'
import DashboardRoot from './DashboardRoot'

export const metadata: Metadata = {
  title: 'USER DASHBOARD | MONASH Lite',
  description:
    'Manage your profile, track orders, and experience personalized shopping on the MONASH Lite dashboard. Your secure hub for all your account activities.',

  robots: {
    index: false,
    follow: false,
  },
}

// মোবাইল ফ্রেন্ডলি হওয়ার জন্য ভিউপোর্ট সেটিংস
export const viewport: Viewport = {
  themeColor: '#1a2a6c', // আপনার ব্র্যান্ড কালারের সাথে মিল রেখে
  width: 'device-width',
  initialScale: 1,
}

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          <ProtectedRoute>
            <DashboardRoot>{children}</DashboardRoot>
          </ProtectedRoute>
        </Providers>
      </body>
    </html>
  )
}
