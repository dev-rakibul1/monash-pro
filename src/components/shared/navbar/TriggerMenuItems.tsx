// src/components/TriggerMenuItems.tsx
'use client'

import { useGetAllCategoryQuery } from '@/redux/APIs/categories/categoriesAPIs'
import {
  TriggerMenuCloseIcon,
  TriggerMenuCloseIconParent,
  TriggerMenuLogoParent,
  TriggerSiderStyle,
} from '@/styles/GStyles'
import { ThemeColors } from '@/theme/color'
import { role } from '@/types/Common'
import { CloseOutlined } from '@ant-design/icons'
import { Layout, Menu } from 'antd'
import Link from 'next/link'
import React from 'react'
import sidebarItems from './MenuItems'

const { Sider } = Layout

interface TriggerMenuProps {
  collapsed: boolean
  onToggle: () => void
}

const TriggerMenuItems: React.FC<TriggerMenuProps> = ({
  collapsed,
  onToggle,
}) => {
  const { data, isLoading, error } = useGetAllCategoryQuery({
    pollingInterval: 30000,
  })

  if (isLoading) {
    return <div>Loading menu...</div>
  }

  if (error) {
    console.error('Error fetching categories:', error)
    return <div>Error loading menu</div>
  }

  const categories = data?.data || [] // API থেকে ক্যাটাগরি ডেটা

  return (
    <>
      {/* Overlay to close menu */}
      <div
        onClick={onToggle}
        className={`${!collapsed ? 'overly' : 'overly-out'}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: collapsed ? -1 : 998,
          transition: 'all 0.3s',
        }}
      />

      {/* Sidebar */}
      <Sider
        collapsed={collapsed}
        collapsedWidth='0'
        width={350}
        theme='light'
        style={{
          transform: collapsed ? 'translateX(-100%)' : 'translateX(0)',
          transition: 'transform 0.3s ease-in-out',
          position: 'fixed',
          top: 0,
          bottom: 0,
          zIndex: 999,
          ...TriggerSiderStyle,
        }}
        className='trigger-menu'
      >
        {/* Close icon */}
        <div onClick={onToggle} style={TriggerMenuCloseIconParent}>
          <span style={TriggerMenuCloseIcon}>
            <CloseOutlined />
          </span>
        </div>

        {/* Logo area */}
        <Link href='/'>
          <div style={TriggerMenuLogoParent}>
            <h1 style={{ fontSize: '22px', color: ThemeColors.colorPrimary }}>
              monash
            </h1>
          </div>
        </Link>

        {/* Menu */}
        <Menu
          theme='light'
          defaultSelectedKeys={['1']}
          mode='inline'
          style={{
            background: ThemeColors.colorPrimaryLight,
            color: ThemeColors.colorTextSecondary,
            height: '100%',
            borderRight: 0,
          }}
          items={sidebarItems(role, categories)} // ক্যাটাগরি পাস করা
        />
      </Sider>
    </>
  )
}

export default TriggerMenuItems
