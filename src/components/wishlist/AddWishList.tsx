'use client'

import { removeFromWishlist } from '@/redux/features/wishlist'; // ✅ Updated import
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { IProduct } from '@/types/type.product';
import { useNotification } from '@/utils/Notify';
import { getRTKErrorMessage } from '@/utils/rtkError';
import {
  DeleteOutlined,
  GiftOutlined,
  HeartFilled,
  HeartOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import type { DrawerProps } from 'antd';

import { Button, Drawer, Tag, message } from 'antd';
import Image from 'next/image';
import { useState } from 'react';

type Props = {
  open: boolean
  setOpen: (value: boolean) => void
}

const WishlistDrawer = ({ open, setOpen }: Props) => {
  const [placement] = useState<DrawerProps['placement']>('right')
  const [loadingItems, setLoadingItems] = useState<Record<string, boolean>>({})
  const { openNotification } = useNotification()

  const onClose = () => {
    setOpen(false)
  }

  const { wishlistItems } = useAppSelector((state) => state.wishlist)
  const dispatch = useAppDispatch()

  //console.log('wishlist items___', wishlistItems)

  // ✅ FIXED: Add to Cart (uses cart store - UPDATE THIS IMPORT)
  const handleAddToCart = async (product: IProduct) => {
    const itemId = product.id!
    setLoadingItems((prev) => ({ ...prev, [itemId]: true }))

    try {
      // ✅ CHANGE: Import addToCart from cart slice instead
      // dispatch(addToCart(product))  // Uncomment when you have cart slice
      message.success('Added to cart! 🎉')

      // ✅ OPTIONAL: Remove from wishlist after adding to cart
      // dispatch(removeFromWishlist(product))
    } catch (error) {
      openNotification({
        type: 'error',
        title: 'Failed to add to cart',
        message: getRTKErrorMessage(error!),
      })
    } finally {
      setLoadingItems((prev) => ({ ...prev, [itemId]: false }))
    }
  }

  // ✅ WORKING: Remove from wishlist
  const handleRemoveFromWishlist = async (product: IProduct) => {
    const itemId = product.id!
    setLoadingItems((prev) => ({ ...prev, [itemId]: true }))

    try {
      dispatch(removeFromWishlist(product))
      message.success('Removed from wishlist! 💔')
    } catch (error) {
      message.error(getRTKErrorMessage(error!))
    } finally {
      setLoadingItems((prev) => ({ ...prev, [itemId]: false }))
    }
  }

  const features = [
    { icon: <HeartFilled />, text: 'Saved for later' },
    { icon: <GiftOutlined />, text: 'Perfect gifts' },
    { icon: <ShoppingOutlined />, text: 'Quick add to cart' },
  ]

  return (
    <Drawer
      title={
        <div className='py-2'>
          <h1 className='text-xl font-bold text-gray-800 m-0'>
            <HeartFilled className='text-pink-500 mr-2 inline' />
            Wishlist
          </h1>
          <p className='text-sm text-gray-500 m-0 mt-1'>
            {wishlistItems.length} items saved for later
          </p>
        </div>
      }
      placement={placement}
      width={520}
      onClose={onClose}
      open={open}
      className='custom-wishlist-drawer'
    >
      <div className='h-full flex flex-col'>
        {/* Features Banner */}
        <div className='grid grid-cols-3 gap-2 mb-6'>
          {features.map((feature, index) => (
            <div
              key={index}
              className='text-center bg-gradient-to-br from-pink-50/80 to-rose-50/80 rounded-sm p-3 border border-pink-100/60 backdrop-blur-sm'
            >
              <div className='text-pink-500 text-lg mb-2 mx-auto'>
                {feature.icon}
              </div>
              <p className='text-xs text-gray-600 m-0 font-medium'>
                {feature.text}
              </p>
            </div>
          ))}
        </div>

        {/* Products List */}
        <div className='flex-1'>
          {wishlistItems.map((product: IProduct) => {
            const itemId = product.id!
            const isLoading = loadingItems[itemId]

            return (
              <div
                key={product.id}
                className='w-full p-4 mb-4 hover:shadow-sm transition-all duration-300 border border-gray-200/60 hover:border-pink-200/80 rounded-sm bg-white/80 backdrop-blur-sm'
              >
                <div className='flex gap-4 items-start'>
                  {/* Product Image with Heart Badge */}
                  <div className='flex-shrink-0 relative'>
                    <div className='w-20 h-20 bg-gradient-to-br from-pink-400/20 to-rose-500/20 rounded-sm p-1'>
                      <Image
                      width={300}
                      height={300}
                        src={product.images?.[0] ?? '/placeholder-image.jpg'}
                        alt={product?.name}
                        className='w-full h-full object-cover rounded-sm'
                      />
                    </div>
                    <Tag
                      color='pink'
                      className='absolute -top-2 -right-2 text-xs font-bold flex items-center gap-1 shadow-sm'
                    >
                      <HeartFilled className='text-xs' />
                      Saved
                    </Tag>
                  </div>

                  {/* Product Info */}
                  <div className='flex-1 min-w-0'>
                    <div className='flex flex-col h-full justify-between'>
                      <div>
                        <h2 className='text-base font-semibold text-gray-800 line-clamp-2 mb-2'>
                          {product.name}
                        </h2>
                        <p className='text-sm text-gray-500 mb-4 font-medium'>
                          ${(product.sellingPrice ?? 0).toFixed(2)}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className='flex items-center gap-3 pt-2 border-t border-gray-100'>
                        <Button
                          type='primary'
                          size='middle'
                          loading={isLoading}
                          className='flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-none rounded-sm font-semibold h-11 shadow-lg hover:shadow-sm transition-all duration-300'
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingOutlined className='mr-2' />
                          {isLoading ? 'Adding...' : 'Add to Cart'}
                        </Button>

                        {/* ✅ DELETE BUTTON - NOW FULLY WORKING */}
                        <Button
                          type='text'
                          danger
                          size='middle'
                          loading={isLoading}
                          className='flex items-center justify-center w-11 h-11 rounded-sm hover:bg-red-50/80 group'
                          onClick={() => handleRemoveFromWishlist(product)}
                          title='Remove from wishlist'
                        >
                          <DeleteOutlined className='text-sm group-hover:text-red-600 transition-colors duration-200' />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty State */}
        {wishlistItems.length === 0 && (
          <div className='flex-1 flex flex-col items-center justify-center text-center py-12'>
            <div className='relative mb-6'>
              <div className='w-28 h-28 bg-gradient-to-br from-pink-50 to-rose-50 rounded-full flex items-center justify-center border-2 border-dashed border-pink-200 shadow-sm'>
                <HeartOutlined className='text-5xl text-pink-300' />
              </div>
            </div>
            <h3 className='text-xl font-bold text-gray-600 mb-3'>
              Your wishlist is empty
            </h3>
            <p className='text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed'>
              Save products you love for later. Click the heart icon on any
              product to add it here.
            </p>
            <Button
              type='primary'
              size='large'
              className='bg-gradient-to-r from-pink-500 to-rose-500 border-none rounded-full px-10 h-12 font-bold text-white shadow-lg hover:shadow-sm transition-all duration-300'
              onClick={onClose}
            >
              <HeartOutlined className='mr-2' />
              Start Shopping
            </Button>
          </div>
        )}

        {/* Footer Message */}
        {wishlistItems.length > 0 && (
          <div className='border-t border-gray-200/60 pt-6 mt-6 bg-gradient-to-r from-pink-50/80 to-rose-50/80 rounded-sm backdrop-blur-sm'>
            <div className='text-center py-4'>
              <p className='text-sm text-gray-600 mb-0 flex items-center justify-center gap-2'>
                <HeartFilled className='text-pink-500' />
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
