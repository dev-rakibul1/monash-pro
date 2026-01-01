'use client'

import DashboardCom from '@/components/dashboard/DashboardCom'
import Footer from '@/components/shared/footer/Footer'
import StickyMenuWrapper from '@/components/shared/navbar/StickyMenuWrapper'
import { AlignRightIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const DashboardRoot = ({ children }: { children: React.ReactNode }) => {
  const [collapsed, setCollapsed] = useState<boolean>(false)
  const [isMobile, setIsMobile] = useState<boolean>(false)

  // Detect screen size for responsiveness
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024 // lg breakpoint
      setIsMobile(mobile)
      setCollapsed(mobile) // default collapsed on mobile
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className='min-h-screen flex flex-col'>
      {/* Navbar */}
      <nav>
        <StickyMenuWrapper />
      </nav>

      {/* Main Content */}
      <main className='flex flex-1 relative box-container'>
        {/* Sidebar */}
        <aside
          className={`transition-transform duration-300 
          ${
            isMobile
              ? `fixed top-0 left-0 z-[999] h-full w-4/5 transform ${
                  collapsed ? '-translate-x-full' : 'translate-x-0'
                }`
              : 'lg:w-1/5 sticky top-0 h-screen translate-x-0'
          }`}
        >
          <DashboardCom
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            role='customer'
          />
        </aside>

        {/* Main Section */}
        <div
          className={`flex-1  transition-all duration-300 ${
            !isMobile ? 'lg:w-4/5' : 'w-full'
          }`}
        >
          {/* Top bar with toggle icon (only visible on mobile) */}
          {isMobile && (
            <div className='p-4 flex items-center justify-between'>
              <h3>Dashboard</h3>
              <AlignRightIcon
                onClick={() => setCollapsed((prev) => !prev)}
                className='text-[22px] text-primary cursor-pointer mr-4'
                aria-label='Toggle sidebar'
              />
            </div>
          )}

          {children}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default DashboardRoot
