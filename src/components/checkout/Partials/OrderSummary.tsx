import {
  addToCart,
  deleteFromCart,
  removeOneFromCart,
} from '@/redux/features/cart'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { IProduct } from '@/types/type.product'
import { DeleteOutlined, MinusOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Divider, Input, Space, Tag } from 'antd'
import React from 'react'

interface OrderSummaryProps {
  totals: {
    subtotal: number
    sale: number
    shipping: number
    total: number
  }
  promoCode: string
  setPromoCode: (code: string) => void
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  totals,
  promoCode,
  setPromoCode,
}) => {
  const { products, totalAmount } = useAppSelector((state) => state.cart)
  const dispatch = useAppDispatch()
  const productCount = products?.reduce(
    (total, product) => total + product.quantity!,
    0
  )

  const handleToCartIncrement = (product: IProduct) => {
    dispatch(addToCart(product))
  }

  const handleToCartDecrement = (product: IProduct) => {
    dispatch(removeOneFromCart(product))
  }

  // Helper component to render a single product (extracted from main file)
  const ProductSummaryItem: React.FC<{ product: IProduct }> = ({ product }) => (
    <div className='w-full p-2 mt-3 hover:shadow-sm transition-all duration-300 border border-gray-200 hover:border-blue-200 rounded-sm'>
      <div className='flex gap-4'>
        {/* Product Image with Gradient Border */}
        <div className='flex-shrink-0 relative'>
          <div className='w-20 h-20 bg-gray-100 rounded-sm p-0.5 flex items-center justify-center'>
            {/* Replace with actual image in a real app */}
            <span className='text-xs text-gray-500'>IMG</span>
          </div>
          {product.quantity && product.quantity > 1 && (
            <Tag
              color='blue'
              className='absolute -top-2 -right-2 text-xs font-bold'
            >
              ×{product.quantity}
            </Tag>
          )}
        </div>

        {/* Product Info & Controls */}
        <div className='flex-1 min-w-0'>
          <div className='flex flex-col h-full justify-between'>
            <div>
              <h2 className='text-base text-gray-800 line-clamp-2 mb-1'>
                {product.name}
              </h2>
              <p className='text-sm text-gray-500 mb-2'>
                ${(product.sellingPrice ?? 0).toFixed(2)} each
              </p>
              <div className='flex items-center justify-between'>
                <span className='text-lg font-bold text-blue-600'>
                  $
                  {(
                    (product.sellingPrice ?? 0) * (product.quantity ?? 0)
                  ).toFixed(2)}
                </span>

                {/* Quantity Controls */}
                <div className='flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1'>
                  <Button
                    size='small'
                    type='text'
                    className='flex items-center justify-center w-6 h-6 min-w-6 rounded-full hover:bg-white'
                    onClick={() => handleToCartDecrement(product)}
                  >
                    <MinusOutlined className='text-xs' />
                  </Button>

                  <span className='min-w-6 text-center font-bold text-gray-700 text-sm'>
                    {product.quantity ?? 0}
                  </span>

                  <Button
                    size='small'
                    type='text'
                    className='flex items-center justify-center w-6 h-6 min-w-6 rounded-full hover:bg-white'
                    onClick={() => handleToCartIncrement(product)}
                  >
                    <PlusOutlined className='text-xs' />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Delete Button */}
        <Button
          type='text'
          danger
          size='small'
          className='flex items-center justify-center w-8 h-8 rounded-full hover:bg-red-50 self-start'
          onClick={() => dispatch(deleteFromCart(product))}
        >
          <DeleteOutlined className='text-sm' />
        </Button>
      </div>
    </div>
  )

  return (
    <div className='sticky top-4 space-y-4'>
      {/* Promo Code Input */}
      <div className='shadow-sm rounded-sm p-4 bg-white'>
        <h3 className='font-bold mb-2 text-gray-800'>Have a promo-code?</h3>
        <Space.Compact className='w-full'>
          <Input
            size='large'
            placeholder='Promo-code'
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
          />
          <Button
            size='large'
            type='primary'
            className='bg-green-600 hover:!bg-green-700 !border-green-600'
          >
            APPLY
          </Button>
        </Space.Compact>
      </div>

      {/* Order Summary */}
      <div className='shadow-sm rounded-sm bg-white'>
        <div className='p-4 border-b-3 border-blue-600'>
          <h2 className='text-xl font-extrabold text-blue-600'>
            ORDER SUMMARY
          </h2>
        </div>
        <div className='p-4'>
          <p className='text-sm text-gray-500 mb-4'>
            {productCount} items in Cart
          </p>

          {/* Products List (max height added for scrolling) */}
          <div className='flex-1 max-h-60 overflow-y-auto pr-1'>
            {products.map((product: IProduct) => (
              <ProductSummaryItem key={product.id} product={product} />
            ))}
          </div>

          <Divider className='my-0' />
          <div className='space-y-2 py-4 text-gray-700'>
            <div className='flex justify-between font-semibold'>
              <span>Subtotal:</span>
              <span>{totalAmount.toFixed(3)} ֏</span>
            </div>
            {totals.sale > 0 && (
              <div className='flex justify-between'>
                <span>Sale / Discount:</span>
                <span className='text-red-600 font-bold'>
                  - {totals.sale.toFixed(3)} ֏
                </span>
              </div>
            )}
            <div className='flex justify-between'>
              <span>Shipping:</span>
              <span className='text-green-600 font-bold'>FREE</span>
            </div>
          </div>
          <Divider className='my-0' />
          <div className='flex justify-between items-center pt-4 font-extrabold text-3xl text-gray-900'>
            <span>Total:</span>
            <span className='text-blue-600'>{totals.total.toFixed(3)} ֏</span>
          </div>
          <Button
            type='link'
            className='mt-4 p-0 text-gray-500 text-sm hover:!text-gray-700 w-full text-center'
          >
            View / Edit Shopping Cart
          </Button>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary
