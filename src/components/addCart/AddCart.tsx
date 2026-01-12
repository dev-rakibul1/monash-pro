'use client'

import {
  addToCart,
  deleteFromCart,
  removeOneFromCart,
} from '@/redux/features/cart'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { IProduct } from '@/types/type.product'
import {
  DeleteOutlined,
  GiftOutlined,
  MinusOutlined,
  PlusOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  ShoppingOutlined,
} from '@ant-design/icons'
import type { DrawerProps } from 'antd'

import { Button, Drawer, Progress, Tag } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useCartTotals } from '../checkout/summeryCalculation/useCartTotals'

type Props = {
  open: boolean
  setOpen: (value: boolean) => void
}

const AddToProductCart = ({ open, setOpen }: Props) => {
  const [placement] = useState<DrawerProps['placement']>('right')
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const onClose = () => {
    setOpen(false)
  }

  const {
    items,
    subtotal,
    totalSaved,
    shipping,
    netPayable,
    itemCount,
    savedPerUnit,
  } = useCartTotals()
  const { products } = useAppSelector(state => state.cart) // for UI listing

  let totalAmount = 0

  // const { products, totalAmount } = useAppSelector((state) => state.cart)
  const dispatch = useAppDispatch()

  const productCount = products?.reduce(
    (total, product) => total + product.quantity!,
    0
  )

  const shippingThreshold = 50
  const freeShippingProgress = Math.min(
    (totalAmount / shippingThreshold) * 100,
    100
  )
  const needsForFreeShipping = Math.max(shippingThreshold - totalAmount, 0)

  const handleToCartIncrement = (product: IProduct) => {
    dispatch(addToCart(product))
  }

  const handleToCartDecrement = (product: IProduct) => {
    dispatch(removeOneFromCart(product))
  }

  const handleCheckout = () => {
    setIsCheckingOut(true)
    // Simulate checkout process
    setTimeout(() => {
      setIsCheckingOut(false)
      setOpen(false)
    }, 2000)
  }

  const features = [
    { icon: <RocketOutlined />, text: 'Free shipping over $50' },
    { icon: <SafetyCertificateOutlined />, text: 'Secure checkout' },
    { icon: <GiftOutlined />, text: 'Easy returns' },
  ]

  return (
    <Drawer
      title={
        <div className="py-2">
          <h1 className="text-xl font-bold text-gray-800 m-0">Shopping Cart</h1>
        </div>
      }
      placement={placement}
      width={520}
      onClose={onClose}
      open={open}
      className="custom-cart-drawer"
    >
      <p className="text-sm text-gray-500 m-0">Total: {productCount} items</p>
      <div className="h-full flex flex-col">
        {/* Free Shipping Progress */}
        {totalAmount < shippingThreshold && totalAmount > 0 && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-sm-sm mb-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-3">
              <RocketOutlined className="text-blue-600 text-lg" />
              <div className="flex-1">
                <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                  <span>
                    Add ${needsForFreeShipping.toFixed(2)} for free shipping!
                  </span>
                  <span>{freeShippingProgress.toFixed(0)}%</span>
                </div>
                <Progress
                  percent={freeShippingProgress}
                  showInfo={false}
                  strokeColor={{
                    '0%': '#3b82f6',
                    '100%': '#6366f1',
                  }}
                  className="mb-1"
                />
              </div>
            </div>
          </div>
        )}

        {/* Features Banner */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="text-center  bg-gray-50 rounded-sm-lg">
              <div className="text-blue-600 text-lg mb-1">{feature.icon}</div>
              <p className="text-xs text-gray-600 m-0">{feature.text}</p>
            </div>
          ))}
        </div>

        {/* Products List */}
        <div className="flex-1 ">
          {products.map((product: IProduct) => (
            <div
              key={product.id}
              className="w-full p-2 mt-3  hover:shadow-sm transition-all duration-300 border border-gray-200 hover:border-blue-200 rounded-sm-2xl"
            >
              <div className="flex gap-4">
                {/* Product Image with Gradient Border */}
                <div className="flex-shrink-0 relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-sm-sm p-0.5">
                    <Image
                      width={300}
                      height={300}
                      src={product.images?.[0] ?? ''}
                      alt={product?.name}
                      className="w-full h-full object-cover rounded-sm-sm"
                    />
                  </div>
                  {product.quantity && product.quantity > 1 && (
                    <Tag
                      color="blue"
                      className="absolute -top-2 -right-2 text-xs font-bold"
                    >
                      ×{product.quantity}
                    </Tag>
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <h2 className="text-base text-gray-800 line-clamp-2 mb-1">
                        {product.name}
                      </h2>

                      <div className="mb-2">
                        <div className="flex items-center gap-2">
                          {product?.discount && (
                            <span className="line-through text-gray-400 text-sm">
                              ৳{product.sellingPrice.toFixed(2)}
                            </span>
                          )}

                          <span className="text-lg font-semibold text-gray-900">
                            ৳
                            {(
                              product.sellingPrice -
                              (product.sellingPrice * (product.discount ?? 0)) /
                                100
                            ).toFixed(2)}
                          </span>

                          {product?.discount && (
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-md">
                              {product.discount}% OFF
                            </span>
                          )}
                        </div>

                        <p className="text-gray-500 text-xs">per item</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-blue-600">
                          $
                          {items
                            .find(i => i.id === product.id)
                            ?.lineTotal.toFixed(2)}
                        </span>

                        {/* Discount */}
                        {items?.find(i => i.id === product.id)?.saved > 0 && (
                          <p className="text-xs text-green-600">
                            You save $
                            {items
                              .find(i => i.id === product.id)!
                              .saved.toFixed(2)}
                          </p>
                        )}

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 bg-gray-100 rounded-sm-full px-2 py-1">
                          <Button
                            size="small"
                            type="text"
                            className="flex items-center justify-center w-6 h-6 min-w-6 rounded-sm-full hover:bg-white"
                            onClick={() => handleToCartDecrement(product)}
                          >
                            <MinusOutlined className="text-xs" />
                          </Button>

                          <span className="min-w-6 text-center font-bold text-gray-700 text-sm">
                            {product.quantity ?? 0}
                          </span>

                          <Button
                            size="small"
                            type="text"
                            className="flex items-center justify-center w-6 h-6 min-w-6 rounded-sm-full hover:bg-white"
                            onClick={() => handleToCartIncrement(product)}
                          >
                            <PlusOutlined className="text-xs" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Delete Button */}
                <Button
                  type="text"
                  danger
                  size="small"
                  className="flex items-center justify-center w-8 h-8 rounded-sm-full hover:bg-red-50 self-start"
                  onClick={() => dispatch(deleteFromCart(product))}
                >
                  <DeleteOutlined className="text-sm" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <div className="relative mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-sm-full flex items-center justify-center">
                <ShoppingOutlined className="text-4xl text-gray-400" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-500 mb-2">
              Your cart feels lonely
            </h3>
            <p className="text-gray-400 mb-6 max-w-xs">
              Add some amazing products to get started with your shopping
              journey
            </p>
            <Button
              type="primary"
              size="large"
              className="bg-gradient-to-r from-blue-500 to-purple-600 border-none rounded-sm-full px-8 h-12 font-bold"
              onClick={onClose}
            >
              Start Shopping
            </Button>
          </div>
        )}

        {/* Checkout Footer */}
        {products.length > 0 && (
          <div className="border-t border-gray-200 pt-4 mt-4 bg-white sticky bottom-0">
            {/* Summary */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Discount</span>
                <span className="text-green-600">
                  -${totalSaved.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              {totalAmount >= shippingThreshold && (
                <div className="flex justify-between text-green-600 text-sm">
                  <span>You saved $5.99 on shipping! 🎉</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-blue-600">
                    ${netPayable.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Checkout Button */}
            <Link href={`/checkout`}>
              <Button
                type="primary"
                size="large"
                loading={isCheckingOut}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-none h-12 text-lg font-bold rounded-sm-sm shadow-lg hover:shadow-sm transition-all duration-300"
                onClick={handleCheckout}
              >
                {isCheckingOut ? (
                  'Processing...'
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <SafetyCertificateOutlined />
                    Secure Checkout
                    <span className="text-white/90">
                      • $
                      {(
                        totalAmount +
                        (totalAmount >= shippingThreshold ? 0 : 5.99)
                      ).toFixed(2)}
                    </span>
                  </span>
                )}
              </Button>
            </Link>

            {/* Security Badge */}
            <div className="text-center mt-3">
              <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                <SafetyCertificateOutlined />
                100% Secure Checkout • Protected by SSL Encryption
              </p>
            </div>
          </div>
        )}
      </div>
    </Drawer>
  )
}

export default AddToProductCart
