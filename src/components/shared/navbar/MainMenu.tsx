// src/components/MainMenu.tsx
'use client'

import { useGetAllCategoryQuery } from '@/redux/APIs/categories/categoriesAPIs'
import { ThemeColors } from '@/theme/color'
import { role } from '@/types/Common' // আপনার role টাইপ
import { ConfigProvider, Layout, Menu, Spin } from 'antd'
import { useEffect, useState } from 'react'
import sidebarItems from './MenuItems'

const { Header } = Layout

const MainMenu = () => {
  const [isMobile, setIsMobile] = useState(false)
  const { data, isLoading, error } = useGetAllCategoryQuery({
    pollingInterval: 30000,
  }) // RTK Query দিয়ে ফেচ

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 992)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (isLoading)
    return (
      <div className='flex items-center justify-center'>
        <Spin size='small' className='flex items-center justify-center' />
      </div>
    )
  if (error)
    return (
      <div className='flex items-center justify-center'>
        <Spin size='small' className='flex items-center justify-center' />
      </div>
    )

  const categories = data?.data || [] // API থেকে data.data হল অ্যারে
  const items = sidebarItems(role, categories) // role পাস করুন, categories পাস

  return (
    <div
      className={`main-menu-sticky ${isMobile ? 'hidden' : 'app-menu-trigger'}`}
      style={{
        background: ThemeColors.bgWhite,
        borderBottom: `1px solid ${ThemeColors?.colorBorder}`,
        borderTop: `1px solid ${ThemeColors?.colorBorder}`,
      }}
    >
      <div className={`box-container`}>
        <ConfigProvider>
          <Header
            style={{
              backgroundColor: 'transparent',
              color: ThemeColors.colorTextPrimary,
              alignItems: 'center',
              width: '100%',
              zIndex: 999,
              display: 'flex',
              justifyContent: 'center',
              padding: '0',
              height: '45px',
            }}
          >
            <Menu
              className='box-container'
              mode='horizontal'
              defaultSelectedKeys={['2']}
              items={items} // ডাইনামিক items
              style={{
                width: '100%',
                justifyContent: 'start',
                background: 'transparent',
                maxWidth: '100%',
                border: 'none',
                fontWeight: '500',
              }}
            />
          </Header>
        </ConfigProvider>
      </div>
    </div>
  )
}

export default MainMenu
