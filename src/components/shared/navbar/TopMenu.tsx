'use client'

import { ThemeColors } from '@/theme/color'
import {
  CarOutlined,
  EnvironmentOutlined,
  FieldTimeOutlined,
} from '@ant-design/icons'
import { useEffect, useState } from 'react'

const TopMenu = () => {
  const [isMobile, setIsMobile] = useState(false)

  // Responsive device depended on screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 992)
    }
    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div className='box-container  py-1'>
      <div className='flex justify-between items-center'>
        {/* Left part */}
        <div>
          <p className='text-gray-600 m-0 text-sm'>
            Welcome to worldwide Megamart!
          </p>
        </div>

        {/* Right part */}
        <div
          className={`flex items-center space-x-6 ${isMobile ? 'hidden' : ''}`}
        >
          <p className='flex items-center text-gray-600 m-0 text-sm mr-2'>
            <EnvironmentOutlined
              style={{ color: ThemeColors.colorPrimary }}
              className='mr-1'
            />
            Deliver to 423651
          </p>
          <p className='flex items-center text-gray-600 m-0 text-sm mr-2'>
            <CarOutlined
              style={{ color: ThemeColors.colorPrimary }}
              className='mr-1'
            />
            Track your order
          </p>
          <p className='flex items-center text-gray-600 m-0 text-sm'>
            <FieldTimeOutlined
              style={{ color: ThemeColors.colorPrimary }}
              className='mr-1'
            />
            All Offers
          </p>
        </div>
      </div>
    </div>
  )
}

export default TopMenu
