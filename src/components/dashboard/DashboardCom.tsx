'use client'

import { CloseOutlined } from '@ant-design/icons'
import { Layout, Menu } from 'antd'
import React from 'react'
import { getCustomerSidebarItems } from './dashboardItems'

const { Sider } = Layout

type IProps = {
  collapsed: boolean
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>
  role: string
}

const DashboardCom: React.FC<IProps> = ({ setCollapsed, role }) => {
  const handleClose = () => setCollapsed(true)

  return (
    <Sider
      collapsed={false}
      collapsedWidth='0'
      width='100%'
      theme='light'
      className='h-full bg-white'
    >
      {/* Close icon for mobile */}
      <div className='flex justify-end p-4 lg:hidden'>
        <CloseOutlined
          onClick={handleClose}
          className='text-lg text-primary cursor-pointer'
        />
      </div>

      {/* Logo */}

      <div className='p-4 text-center'>
        <h1 className='text-[22px] text-primary font-semibold'>Dashboard</h1>
      </div>

      {/* Sidebar Menu */}
      <Menu
        theme='light'
        defaultSelectedKeys={['home']}
        mode='inline'
        className='bg-primary-light text-secondary border-r-0 h-full pb-10'
        items={getCustomerSidebarItems(role)}
      />
    </Sider>
  )
}

export default DashboardCom
