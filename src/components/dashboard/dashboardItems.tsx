import {
  ArrowRightOutlined,
  HeartOutlined,
  HomeOutlined,
  MessageOutlined,
  SettingOutlined,
  ShoppingCartOutlined,
  TruckOutlined,
  UserOutlined,
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import Link from 'next/link'

export const getCustomerSidebarItems = (): MenuProps['items'] => [
  {
    label: <Link href='/home'>Home</Link>,
    key: 'home',
    icon: <HomeOutlined />,
  },
  {
    label: 'My Account',
    key: 'profile',
    icon: <UserOutlined />,
    children: [
      {
        label: <Link href={`/dashboard/profile`}>Profile Information</Link>,
        key: `/dashboard/profile`,
        icon: <ArrowRightOutlined />,
      },
      {
        label: <Link href={`/dashboard/change-password`}>Change Password</Link>,
        key: `/dashboard/change-password`,
        icon: <ArrowRightOutlined />,
      },
      {
        label: <Link href={`/dashboard/address-book`}>Address Book</Link>,
        key: `/dashboard/address-book`,
        icon: <ArrowRightOutlined />,
      },
    ],
  },
  {
    label: 'My Orders',
    key: 'orders',
    icon: <ShoppingCartOutlined />,
    children: [
      {
        label: <Link href={`/dashboard/orders`}>Order History</Link>,
        key: `/dashboard/orders`,
        icon: <ArrowRightOutlined />,
      },
      {
        label: <Link href={`/dashboard/order-tracking`}>Track Order</Link>,
        key: `/dashboard/order-tracking`,
        icon: <ArrowRightOutlined />,
      },
      {
        label: <Link href={`/dashboard/returns`}>Return Requests</Link>,
        key: `/dashboard/returns`,
        icon: <ArrowRightOutlined />,
      },
    ],
  },
  {
    label: <Link href={`/dashboard/wishlist`}>Wishlist</Link>,
    key: `/dashboard/wishlist`,
    icon: <HeartOutlined />,
  },
  {
    label: <Link href={`/dashboard/reviews`}>My Reviews</Link>,
    key: `/dashboard/reviews`,
    icon: <MessageOutlined />,
  },
  {
    label: 'Shipping & Tracking',
    key: 'shipping',
    icon: <TruckOutlined />,
    children: [
      {
        label: <Link href={`/dashboard/shipping-status`}>Shipping Status</Link>,
        key: `/dashboard/shipping-status`,
        icon: <ArrowRightOutlined />,
      },
      {
        label: (
          <Link href={`/dashboard/delivery-addresses`}>Delivery Addresses</Link>
        ),
        key: `/dashboard/delivery-addresses`,
        icon: <ArrowRightOutlined />,
      },
    ],
  },
  {
    label: 'Settings',
    key: 'settings',
    icon: <SettingOutlined />,
    children: [
      {
        label: <Link href={`/dashboard/notifications`}>Notifications</Link>,
        key: `/dashboard/notifications`,
        icon: <ArrowRightOutlined />,
      },
      {
        label: <Link href={`/dashboard/message`}>Message</Link>,
        key: `/dashboard/message`,
        icon: <ArrowRightOutlined />,
      },
      {
        label: <Link href={`/dashboard/privacy`}>Privacy & Security</Link>,
        key: `/dashboard/privacy`,
        icon: <ArrowRightOutlined />,
      },
    ],
  },
]
