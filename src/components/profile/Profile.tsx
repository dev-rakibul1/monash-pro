'use client'

import { useLogoutCustomerMutation } from '@/redux/APIs/customers/customerAPIs'
import { useNotification } from '@/utils/Notify'
import { HomeOutlined, UserOutlined } from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { Avatar, Dropdown, Spin } from 'antd'
import { LogOut } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

interface IProps {
  image?: string
}

const Profile: React.FC<IProps> = ({ image }) => {
  const [imgError, setImgError] = useState(false)
  const router = useRouter()
  const { openNotification } = useNotification()

  const [logoutCustomer, { isLoading }] = useLogoutCustomerMutation()

  const items: MenuProps['items'] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      icon: <HomeOutlined style={{ fontSize: 16 }} />,
    },
    {
      key: 'account',
      label: 'My Account',
      icon: <UserOutlined style={{ fontSize: 16 }} />,
    },

    {
      key: 'logout',
      label: isLoading ? (
        <Spin size='small' className='flex items-center justify-center' />
      ) : (
        'Logout'
      ),
      icon: <LogOut size={16} strokeWidth={2} />,
    },
  ]

  const handleMenuClick: MenuProps['onClick'] = async (e) => {
    switch (e.key) {
      case 'logout':
        try {
          await logoutCustomer().unwrap()
          localStorage.removeItem('token') // যদি HTTPOnly না হয়

          openNotification({
            type: 'success',
            title: 'Logged out',
            message: 'You have successfully logged out.',
          })

          router.push('/login')
        } catch (err) {
          console.error(err)
          openNotification({
            type: 'error',
            title: 'Logout Failed',
            message: 'Something went wrong. Please try again.',
          })
        }
        break

      case 'dashboard':
        router.push('/dashboard')
        break

      case 'account':
        router.push('/dashboard/profile')
        break
    }
  }

  return (
    <Dropdown menu={{ items, onClick: handleMenuClick }}>
      <a onClick={(e) => e.preventDefault()}>
        {image && !imgError ? (
          <Avatar
            src={
              <Image
                width={300}
                height={300}
                src={image}
                alt='avatar'
                onError={() => setImgError(true)}
              />
            }
            size={28}
          />
        ) : (
          <Avatar size={28} icon={<UserOutlined />} />
        )}
      </a>
    </Dropdown>
  )
}

export default Profile
