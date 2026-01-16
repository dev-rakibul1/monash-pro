'use client'

import {
  DeleteOutlined,
  GiftOutlined,
  MinusOutlined,
  PlusOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  ShoppingOutlined,
} from '@ant-design/icons'
import { Button, Divider, Drawer, Progress, Tag } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import {
  addToCart,
  deleteFromCart,
  removeOneFromCart,
} from '@/redux/features/cart'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { IProduct } from '@/types/type.product'
import { useCartTotals } from '../checkout/summeryCalculation/useCartTotals'

type Props = {
  open: boolean
  setOpen: (value: boolean) => void
}

const AddToProductCart = ({ open, setOpen }: Props) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const dispatch = useAppDispatch()
  const { products } = useAppSelector(state => state.cart)

  const { items, subtotal, totalSaved, shipping, netPayable, itemCount } =
    useCartTotals()

  // Logic Constants
  const shippingThreshold = 50
  const freeShippingProgress = Math.min(
    (subtotal / shippingThreshold) * 100,
    100
  )
  const needsForFreeShipping = Math.max(shippingThreshold - subtotal, 0)

  const handleClose = () => setOpen(false)

  const handleCheckout = () => {
    setIsCheckingOut(true)
    setTimeout(() => {
      setIsCheckingOut(false)
      setOpen(false)
    }, 2000)
  }

  // console.log(products)

  const features = [
    { icon: <RocketOutlined />, text: 'Free shipping over $50' },
    { icon: <SafetyCertificateOutlined />, text: 'Secure checkout' },
    { icon: <GiftOutlined />, text: 'Easy returns' },
  ]

  return (
    <Drawer
      title={
        <h1 className="text-xl font-bold text-gray-800 m-0">Shopping Cart</h1>
      }
      placement="right"
      width={520}
      onClose={handleClose}
      open={open}
      className="custom-cart-drawer"
    >
      <div className="h-full flex flex-col">
        {/* 1. Header Info */}
        <p className="text-sm text-gray-500 mb-4">Total: {itemCount} items</p>

        {/* 2. Free Shipping Progress (Optimized Logic) */}
        {subtotal < shippingThreshold && subtotal > 0 && (
          <div className="bg-blue-50 p-4 rounded-sm mb-6 border border-blue-100">
            <div className="flex items-center gap-3">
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
                  strokeColor={{ '0%': '#3b82f6', '100%': '#6366f1' }}
                  size="small"
                />
              </div>
            </div>
          </div>
        )}

        {/* 3. Features Banner */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="py-3 px-1 text-center bg-gray-50 rounded-sm border border-gray-100"
            >
              <div className="text-blue-600 text-lg mb-1">{feature.icon}</div>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold m-0 leading-tight">
                {feature.text}
              </p>
            </div>
          ))}
        </div>

        {/* 4. Products List (Cleaned Up Layout) */}
        <div className="flex-1 overflow-y-auto space-y-4">
          {products.length > 0 ? (
            products.map((product: IProduct) => {
              const cartItem = items.find(i => i.id === product.id)
              const finalPrice =
                product.sellingPrice -
                (product.sellingPrice * (product.discount ?? 0)) / 100

              return (
                <div
                  key={product.id}
                  className="p-3 border border-gray-100 rounded-sm hover:border-blue-200 hover:shadow-sm transition-all bg-white"
                >
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="relative w-20 h-20 flex-shrink-0">
                      <div className="w-full h-full bg-gray-50 rounded-sm overflow-hidden border border-gray-100">
                        <Image
                          fill
                          src={product.images?.[0] ?? ''}
                          alt={product?.name}
                          className="object-cover"
                        />
                      </div>
                      {product.quantity! > 1 && (
                        <Tag
                          color="blue"
                          className="absolute -top-2 -right-2 m-0 rounded-sm font-bold"
                        >
                          ×{product.quantity}
                        </Tag>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 leading-snug">
                            {product.name}
                          </h2>
                          <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            size="small"
                            className="ml-2 rounded-sm hover:bg-red-50"
                            onClick={() => dispatch(deleteFromCart(product))}
                          />
                        </div>

                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-base font-bold text-gray-900">
                            TK {finalPrice.toFixed(2)}
                          </span>
                          {product.discount && (
                            <span className="text-xs text-gray-400 line-through">
                              TK {product.sellingPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3 bg-gray-100 rounded-sm px-2 py-1">
                          <Button
                            size="small"
                            type="text"
                            icon={<MinusOutlined className="text-[10px]" />}
                            className="flex items-center justify-center w-6 h-6 rounded-sm bg-white shadow-sm"
                            onClick={() => dispatch(removeOneFromCart(product))}
                          />
                          <span className="text-xs font-bold text-gray-700">
                            {product.quantity}
                          </span>
                          <Button
                            size="small"
                            type="text"
                            icon={<PlusOutlined className="text-[10px]" />}
                            className="flex items-center justify-center w-6 h-6 rounded-sm bg-white shadow-sm"
                            onClick={() => dispatch(addToCart(product))}
                          />
                        </div>

                        {cartItem?.saved && cartItem.saved > 0 && (
                          <span className="text-[11px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-sm">
                            Saved TK {cartItem.saved.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            /* Empty State */
            <div className="h-full flex flex-col items-center justify-center py-10">
              <ShoppingOutlined className="text-6xl text-gray-200 mb-4" />
              <h3 className="text-lg font-bold text-gray-400">
                Your cart is empty
              </h3>
              <Button type="link" onClick={handleClose}>
                Continue Shopping
              </Button>
            </div>
          )}
        </div>

        {/* 5. Checkout Footer (Sticky) */}
        {products.length > 0 && (
          <div className="pt-6 border-t border-gray-100 bg-white">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Subtotal</span>
                <span className="text-gray-900 font-medium">
                  TK {subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Total Savings</span>
                <span className="text-green-600 font-medium">
                  -TK {totalSaved.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Shipping</span>
                <span className="text-gray-900 font-medium">
                  {shipping === 0 ? 'FREE' : `TK ${shipping.toFixed(2)}`}
                </span>
              </div>
              <Divider className="my-2" />
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">
                  Total Payable
                </span>
                <span className="text-xl font-black text-blue-600">
                  TK {netPayable.toFixed(2)}
                </span>
              </div>
            </div>

            <Link href="/checkout" passHref>
              <Button
                type="primary"
                size="large"
                loading={isCheckingOut}
                block
                className="h-14 rounded-sm bg-gradient-to-r from-blue-600 to-indigo-600 border-none font-bold text-lg shadow-md hover:shadow-lg transition-all"
                onClick={handleCheckout}
              >
                {!isCheckingOut && (
                  <SafetyCertificateOutlined className="mr-2" />
                )}
                {isCheckingOut ? 'Processing...' : 'Secure Checkout'}
              </Button>
            </Link>

            <p className="text-[10px] text-gray-400 text-center mt-3 uppercase tracking-tighter">
              <SafetyCertificateOutlined className="mr-1" /> 100% Secure • SSL
              Encrypted • Fast Delivery
            </p>
          </div>
        )}
      </div>
    </Drawer>
  )
}

export default AddToProductCart
