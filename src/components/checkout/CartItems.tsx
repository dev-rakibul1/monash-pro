'use client'

import {
  addToCart,
  deleteFromCart,
  removeOneFromCart,
} from '@/redux/features/cart'
import { useAppDispatch } from '@/redux/hooks'
import { IProduct } from '@/types/type.product'
import { DeleteOutlined, MinusOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Tag } from 'antd'
import Image from 'next/image'
import React from 'react'

const DEFAULT_IMG = '/mnt/data/5290032f-b874-44b0-b907-956daff2c896.png'

const safeNum = (v?: number) => (Number.isFinite(Number(v)) ? Number(v) : 0)

const fmt = (value?: number, label = 'TK') =>
  safeNum(value).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ` ${label}`

interface CartItemsProps {
  products: IProduct[]
}

const CartItems: React.FC<CartItemsProps> = ({ products }) => {
  const dispatch = useAppDispatch()

  if (!products || products.length === 0) {
    return (
      <div className="py-6 text-center text-gray-400">No products in cart</div>
    )
  }

  return (
    <>
      {products.map(product => {
        const qty = safeNum(product.quantity)
        const basePrice = safeNum(product.basePrice)
        const sellingPrice = safeNum(product.sellingPrice)
        const discount = safeNum(product.discount)

        const lineTotal = sellingPrice * qty
        const unitSave =
          discount > 0 && basePrice > sellingPrice
            ? basePrice - sellingPrice
            : 0
        const totalSave = unitSave * qty

        return (
          <div
            key={product.id}
            className="w-full p-3 mt-3 border border-gray-200 rounded-md bg-white"
          >
            <div className="flex gap-4 items-start">
              {/* IMAGE */}
              <div className="w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border bg-gray-50">
                <Image
                  width={300}
                  height={300}
                  src={product.images?.[0] || DEFAULT_IMG}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* INFO */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                  {product.name}
                </h3>

                {/* PRICE SECTION */}
                <div className="mt-1 space-y-0.5">
                  {discount > 0 && (
                    <p className="text-xs text-gray-400 line-through">
                      {fmt(basePrice)}
                    </p>
                  )}

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-900">
                      {fmt(sellingPrice)}
                    </span>

                    {discount > 0 && (
                      <Tag color="green" className="text-xs">
                        {discount}% OFF
                      </Tag>
                    )}
                  </div>

                  {totalSave > 0 && (
                    <p className="text-xs text-green-600">
                      You save {fmt(totalSave)}
                    </p>
                  )}
                </div>

                {/* QTY + TOTAL */}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
                    <Button
                      size="small"
                      type="text"
                      onClick={() => dispatch(removeOneFromCart(product))}
                      className="w-6 h-6 rounded-full"
                    >
                      <MinusOutlined className="text-xs" />
                    </Button>

                    <span className="min-w-6 text-center font-semibold text-sm">
                      {qty}
                    </span>

                    <Button
                      size="small"
                      type="text"
                      onClick={() => dispatch(addToCart(product))}
                      className="w-6 h-6 rounded-full"
                    >
                      <PlusOutlined className="text-xs" />
                    </Button>
                  </div>

                  <div className="text-sm font-semibold text-gray-900">
                    {fmt(lineTotal)}
                  </div>
                </div>
              </div>

              {/* ACTION */}
              <Button
                type="text"
                danger
                size="small"
                onClick={() => dispatch(deleteFromCart(product))}
                className="w-8 h-8 rounded-full hover:bg-red-50"
              >
                <DeleteOutlined />
              </Button>
            </div>
          </div>
        )
      })}
    </>
  )
}

export default CartItems
