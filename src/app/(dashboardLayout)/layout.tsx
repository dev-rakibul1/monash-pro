import Providers from '@/lib/Providers'
import ProtectedRoute from '@/protection/ProtectedRoute'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google' //
import '../globals.css' // Ensure your global styles are imported
import DashboardRoot from './DashboardRoot'

// 2. Configure the font
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter', // Optional: for Tailwind variable use
})

export const metadata: Metadata = {
  title: 'USER DASHBOARD | MONASH Lite',
  description:
    'Manage your profile, track orders, and experience personalized shopping on the MONASH Lite dashboard.',
  robots: {
    index: false,
    follow: false,
  },
}

export const viewport: Viewport = {
  themeColor: '#1a2a6c',
  width: 'device-width',
  initialScale: 1,
}

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      {/* 3. Apply the font class to the body */}
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <ProtectedRoute>
            <DashboardRoot>{children}</DashboardRoot>
          </ProtectedRoute>
        </Providers>
      </body>
    </html>
  )
}
