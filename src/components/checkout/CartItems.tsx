'use client'

import {
  addToCart,
  deleteFromCart,
  removeOneFromCart,
} from '@/redux/features/cart'
import { useAppDispatch } from '@/redux/hooks'
import { DeleteOutlined, MinusOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Tag } from 'antd'
import Image from 'next/image'
import { useCartTotals } from './summeryCalculation/useCartTotals'

const DEFAULT_IMG = '/fallback/product.png'

const fmt = (v: number, label = 'TK') =>
  v.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ` ${label}`

const CartItems = ({ products }: { products: any[] }) => {
  const dispatch = useAppDispatch()
  const { items } = useCartTotals()

  if (!products?.length) {
    return (
      <div className="py-6 text-center text-gray-400">No products in cart</div>
    )
  }

  return (
    <>
      {items.map(i => {
        const p = products.find(x => x.id === i.id)!

        return (
          <div
            key={i.id}
            className="w-full p-3 mt-3 border border-gray-200 rounded-md bg-white"
          >
            <div className="flex gap-4 items-start">
              {/* IMAGE */}
              <div className="w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border bg-gray-50">
                <Image
                  src={p.images?.[0] || DEFAULT_IMG}
                  width={300}
                  height={300}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* INFO */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                  {p.name}
                </h3>

                <div className="mt-1 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-900">
                      {fmt(i.sellingPrice)}
                    </span>
                    {i.discountPercent > 0 && (
                      <Tag color="green" className="text-xs">
                        {i.discountPercent}% OFF
                      </Tag>
                    )}
                  </div>

                  {i.saved > 0 && (
                    <p className="text-xs text-green-600">
                      You save {fmt(i.saved)}
                    </p>
                  )}
                </div>

                {/* QTY */}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
                    <Button
                      size="small"
                      type="text"
                      onClick={() => dispatch(removeOneFromCart(p))}
                      className="w-6 h-6 rounded-full"
                    >
                      <MinusOutlined className="text-xs" />
                    </Button>

                    <span className="min-w-6 text-center font-semibold text-sm">
                      {i.qty}
                    </span>

                    <Button
                      size="small"
                      type="text"
                      onClick={() => dispatch(addToCart(p))}
                      className="w-6 h-6 rounded-full"
                    >
                      <PlusOutlined className="text-xs" />
                    </Button>
                  </div>

                  <div className="text-sm font-semibold text-gray-900">
                    {fmt(i.lineTotal)}
                  </div>
                </div>
              </div>

              <Button
                type="text"
                danger
                size="small"
                onClick={() => dispatch(deleteFromCart(p))}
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
