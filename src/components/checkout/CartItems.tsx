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

const fmt = (value?: number, label = 'TK') =>
  (Number.isFinite(Number(value)) ? Number(value) : 0).toLocaleString(
    undefined,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  ) + ` ${label}`

interface CartItemsProps {
  products: IProduct[]
}

const CartItems: React.FC<CartItemsProps> = ({ products }) => {
  const dispatch = useAppDispatch()

  const handleToCartIncrement = (product: IProduct) => {
    if (!product) return
    dispatch(addToCart(product))
  }

  const handleToCartDecrement = (product: IProduct) => {
    if (!product) return
    dispatch(removeOneFromCart(product))
  }

  const handleDelete = (product: IProduct) => {
    if (!product) return
    dispatch(deleteFromCart(product))
  }

  if (!products || products.length === 0) {
    return (
      <div className="py-6 text-center text-gray-400">No products in cart</div>
    )
  }

  // console.log(products)

  return (
    <>
      {products.map(product => {
        const qty = product?.quantity ?? 0
        const price = Number(product?.sellingPrice ?? 0)

        return (
          <div
            key={product?.id ?? JSON.stringify(product) /* fallback key */}
            className="w-full p-2 mt-3  transition-all duration-200 border border-gray-200 rounded-sm"
          >
            <div className="flex gap-3 items-start">
              <div className="w-20 h-20 flex-shrink-0 rounded-sm overflow-hidden bg-gray-50 border">
                <Image
                  width={300}
                  height={300}
                  src={product?.thumbnail ?? DEFAULT_IMG}
                  alt={product?.name ?? 'product'}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                  {product?.name ?? 'Unnamed product'}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{fmt(price)} each</p>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
                    <Button
                      size="small"
                      type="text"
                      onClick={() => handleToCartDecrement(product)}
                      className="flex items-center justify-center w-6 h-6 min-w-6 rounded-full"
                    >
                      <MinusOutlined className="text-xs" />
                    </Button>

                    <span className="min-w-6 text-center font-bold text-gray-700 text-sm">
                      {qty}
                    </span>

                    <Button
                      size="small"
                      type="text"
                      onClick={() => handleToCartIncrement(product)}
                      className="flex items-center justify-center w-6 h-6 min-w-6 rounded-full"
                    >
                      <PlusOutlined className="text-xs" />
                    </Button>
                  </div>

                  <div className="text-sm font-semibold text-gray-900">
                    {fmt(price * qty)}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <Button
                  type="text"
                  danger
                  size="small"
                  onClick={() => handleDelete(product)}
                  className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-red-50"
                >
                  <DeleteOutlined />
                </Button>

                {qty > 1 && (
                  <Tag color="blue" className="text-xs">
                    x{qty}
                  </Tag>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </>
  )
}

export default CartItems
