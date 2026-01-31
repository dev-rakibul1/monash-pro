'use client'

import { useAppSelector } from '@/redux/hooks';
import { IProduct } from '@/types/type.product';
import { useNotification } from '@/utils/Notify';
import {
  GiftOutlined,
  HeartFilled,
  HeartOutlined,
  ShoppingOutlined
} from '@ant-design/icons';
import type { DrawerProps } from 'antd';

import { Button, Drawer } from 'antd';
import { useState } from 'react';
import WishlistItem from './WishlistItem';

type Props = {
  open: boolean
  setOpen: (value: boolean) => void
}

const WishlistDrawer = ({ open, setOpen }: Props) => {
  const [placement] = useState<DrawerProps['placement']>('right')
  const { openNotification } = useNotification()

  const onClose = () => {
    setOpen(false)
  }

  const { wishlistItems } = useAppSelector(state => state.wishlist)


// ✅ Logic moved to WishlistItem component

  const features = [
    { icon: <HeartFilled />, text: 'Saved for later' },
    { icon: <GiftOutlined />, text: 'Perfect gifts' },
    { icon: <ShoppingOutlined />, text: 'Quick add to cart' },
  ]

  return (
    <Drawer
      title={
        <div className="py-2">
          <h1 className="text-xl font-bold text-gray-800 m-0">
            <HeartFilled className="text-pink-500 mr-2 inline" />
            Wishlist
          </h1>
          <p className="text-sm text-gray-500 m-0 mt-1">
            {wishlistItems.length} items saved for later
          </p>
        </div>
      }
      placement={placement}
      width={520}
      onClose={onClose}
      open={open}
      className="custom-wishlist-drawer"
    >
      <div className="h-full flex flex-col">
        {/* Features Banner */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center bg-gradient-to-br from-pink-50/80 to-rose-50/80 rounded-sm p-3 border border-pink-100/60 backdrop-blur-sm"
            >
              <div className="text-pink-500 text-lg mb-2 mx-auto">
                {feature.icon}
              </div>
              <p className="text-xs text-gray-600 m-0 font-medium">
                {feature.text}
              </p>
            </div>
          ))}
        </div>

        {/* Products List */}
        <div className="flex-1">
          {wishlistItems.map((product: IProduct) => (
            <WishlistItem key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {wishlistItems.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <div className="relative mb-6">
              <div className="w-28 h-28 bg-gradient-to-br from-pink-50 to-rose-50 rounded-sm flex items-center justify-center border-2 border-dashed border-pink-200  ">
                <HeartOutlined className="text-5xl text-pink-300" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-600 mb-3">
              Your wishlist is empty
            </h3>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
              Save products you love for later. Click the heart icon on any
              product to add it here.
            </p>
            <Button
              type="primary"
              size="large"
              className="bg-gradient-to-r from-pink-500 to-rose-500 border-none rounded-sm px-10 h-12 font-bold text-white   hover:  transition-all duration-300"
              onClick={onClose}
            >
              <HeartOutlined className="mr-2" />
              Start Shopping
            </Button>
          </div>
        )}

        {/* Footer Message */}
        {wishlistItems.length > 0 && (
          <div className="border-t border-gray-200/60 pt-6 mt-6 bg-gradient-to-r from-pink-50/80 to-rose-50/80 rounded-sm backdrop-blur-sm">
            <div className="text-center py-4">
              <p className="text-sm text-gray-600 mb-0 flex items-center justify-center gap-2">
                <HeartFilled className="text-pink-500" />
                <span>Your wishlist items are saved forever! 💖</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </Drawer>
  )
}

export default WishlistDrawer
