'use client'

import { useProductVariantFields } from '@/hooks/useProductVariantFields'
import { IProduct } from '@/types/type.product'
import {
  EnvironmentOutlined,
  InfoCircleOutlined,
  ShoppingOutlined,
  StarFilled,
  SwapRightOutlined,
  TruckOutlined,
} from '@ant-design/icons'
import { Badge, Button, Divider, InputNumber, message, Tag } from 'antd'
import { useState } from 'react'

type IProps = {
  data?: IProduct // Maps to your Prisma Product Model
}

const ProductContent = ({ data }: IProps) => {
  // if (!data) return null
  // --- Price and Discount Logic ---
  // 1. Base Price (Selling price or Purchase price + 350)
  const basePrice =
    data?.sellingPrice ?? (Number(data?.purchasePrice) || 0) + 350

  // 2. Discount Percentage (Default to 5% if not provided)
  const discountPercent = data?.discount || 0

  // 3. Calculate how much money is actually taken off
  const discountAmountPerUnit = (basePrice * discountPercent) / 100

  // 4. Final Price after subtracting the discount amount
  const finalPricePerUnit = basePrice - discountAmountPerUnit

  // --- State Management ---
  const { colors, sizes } = useProductVariantFields(data)
  const [selectedColor, setSelectedColor] = useState<string>('Cream')
  const [selectedSize, setSelectedSize] = useState<string>('S')
  const [quantity, setQuantity] = useState<number>(1)

  // --- Calculations for Sidebar (Live updates based on quantity) ---
  const totalOriginalPrice = basePrice * quantity
  const totalSavings = discountAmountPerUnit * quantity
  const finalSubTotal = finalPricePerUnit * quantity

  console.log('color and si', colors, sizes)

  const p = {
    name: data?.name || 'New Relaxed Fit Sweatshirt Vol. III',
    brand: data?.brand || 'Nike Official',
    category: data?.categoryName || 'Clothing',
    originalPrice: basePrice,
    price: finalPricePerUnit,
    rating: data?.rating || 0,
    reviews: data?.reviewsCount || 0,
    sold: data?.rating,
    stock: data?.stock || 0,
    description:
      data?.description ||
      'Top in sweatshirt fabric made from a cotton blend...',
    location: 'N/A',
    shipping: data?.shippingCharge || 0,
    colors: colors,
    sizes: sizes,
    features: data?.features,
  }

  const handleBuyNow = () => {
    const orderPayload = {
      productId: data?.id,
      productName: p.name,
      color: selectedColor,
      size: selectedSize,
      quantity: quantity,
      pricePerUnit: p.price,
      savings: totalSavings,
      totalPrice: finalSubTotal,
    }
    console.log('Order Submitted:', orderPayload)
    message.success(
      `Order Success! You saved $${totalSavings.toLocaleString()}`
    )
  }

  return (
    <div className='w-full bg-white font-sans antialiased text-[#333] p-6 max-w-[1200px] mx-auto'>
      <div className='flex flex-col lg:flex-row gap-10'>
        {/* --- LEFT: PRODUCT INFO --- */}
        <div className='flex-1'>
          <div className='flex items-center gap-3 mb-2'>
            <Tag
              color='#88a48c'
              className='border-none px-2 py-0 rounded-sm font-bold text-[9px] m-0 uppercase'
            >
              NEW ARRIVAL
            </Tag>
            <span className='text-[10px] text-blue-500 font-bold uppercase tracking-wider'>
              {p.category}
            </span>
          </div>

          <h1 className='text-[34px] font-normal text-[#1a1a1a] leading-[1.1] mb-2 tracking-tight'>
            {p.name}
          </h1>

          <div className='mb-3 text-[11px]'>
            <span className='text-gray-400 font-medium'>Brand: </span>
            <span className='text-gray-800 font-bold underline cursor-pointer'>
              {p.brand}
            </span>
          </div>

          <div className='flex items-center gap-2 mb-4 text-[11px]'>
            <div className='flex items-center text-[#fadb14] gap-0.5'>
              <StarFilled />
              <StarFilled />
              <StarFilled />
              <StarFilled />
              <StarFilled className='text-gray-200' />
              <span className='ml-1 text-black font-bold'>({p.rating})</span>
            </div>
            <span className='text-[#52c41a] cursor-pointer font-medium'>
              {p.reviews} reviews
            </span>
            <span className='text-orange-900/40 font-bold ml-1'>
              {p.sold} Sold
            </span>
          </div>

          {/* Price Section */}
          <div className='mb-8'>
            <div className='flex items-center gap-3'>
              <span className='text-[30px] font-normal text-black'>
                $ {p.price.toLocaleString()}
                <span className='text-[20px] text-gray-300'>,00</span>
              </span>
              {discountPercent > 0 && (
                <>
                  <span className='text-[18px] text-gray-400 line-through mt-2'>
                    $ {p.originalPrice.toLocaleString()}
                  </span>
                  <Tag
                    color='#ff4d4f'
                    className='border-none font-bold text-[10px] mt-1'
                  >
                    {discountPercent}% OFF
                  </Tag>
                </>
              )}
            </div>
            {discountAmountPerUnit > 0 && (
              <p className='text-[11px] text-red-500 font-bold mt-1'>
                You save $ {discountAmountPerUnit.toLocaleString()} per item!
              </p>
            )}
          </div>

          {/* Color Selection */}
          <div className='mb-5'>
            <p className='text-[10px] font-bold text-gray-400 mb-2 tracking-widest uppercase'>
              SELECT COLOR
            </p>
            <div className='flex gap-2'>
              {p.colors.map((color: string) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-5 py-1.5 border rounded-md text-[11px] transition-all font-medium ${
                    selectedColor === color
                      ? 'border-[#1890ff] text-[#1890ff] bg-blue-50/50'
                      : 'border-gray-200 text-gray-400 hover:border-gray-300'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className='mb-6'>
            <div className='flex items-center gap-3 mb-2'>
              <p className='text-[10px] font-bold text-gray-400 tracking-widest uppercase'>
                SELECT SIZE
              </p>
              <span className='text-red-500 text-[10px] italic font-bold flex items-center gap-1'>
                <InfoCircleOutlined className='text-[10px]' /> Only {p.stock}{' '}
                Stocks Left!!
              </span>
            </div>
            <div className='flex gap-2'>
              {p.sizes.map((size: string) => (
                <Badge
                  key={size}
                  dot={size === 'XS' || size === 'S'}
                  color='red'
                  offset={[-2, 4]}
                >
                  <button
                    onClick={() => setSelectedSize(size)}
                    className={`w-10 h-9 flex items-center justify-center border rounded-md text-[11px] font-bold transition-all ${
                      selectedSize === size
                        ? 'border-[#1890ff] text-[#1890ff] shadow-sm'
                        : 'border-gray-100 text-gray-300 hover:border-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <ul className='py-3'>
            <p className='text-[10px] font-bold text-gray-400 mb-2 tracking-widest uppercase'>
              features
            </p>
            {p.features &&
              p.features?.map((fea: string) => (
                <>
                  <li className='text-[12px] text-gray-500 leading-relaxed text-justify max-w-xl font-light'>
                    {' '}
                    <SwapRightOutlined /> {fea}
                  </li>
                </>
              ))}
          </ul>

          {/* Description */}
          {/* <div className='mb-6'>
            <p className='text-[10px] font-bold text-gray-400 mb-2 tracking-widest uppercase'>
              DESCRIPTION
            </p>
            <p className='text-[12px] text-gray-500 leading-relaxed text-justify max-w-xl font-light'>
              {p.description}
            </p>
          </div> */}

          {/* Delivery Details */}
          <div className='space-y-1.5'>
            <p className='text-[10px] font-bold text-gray-400 mb-2 tracking-widest uppercase'>
              DETAILS
            </p>
            <div className='flex items-center gap-2 text-[11px] text-gray-600'>
              <EnvironmentOutlined className='text-gray-400' />
              <span>
                Sent from{' '}
                <span className='font-bold text-black'>{p.location}</span>
              </span>
            </div>
            <div className='flex items-center gap-2 text-[11px] text-gray-600'>
              <TruckOutlined className='text-gray-400' />
              <span>
                Estimated Shipping{' '}
                <span className='font-bold text-black'>${p.shipping}</span>
              </span>
            </div>
          </div>
        </div>

        {/* --- RIGHT: ORDER DETAILS SIDEBAR --- */}
        <div className='w-full lg:w-[340px]'>
          <div className='border border-gray-100 rounded-sm p-6 shadow-sm sticky top-6 bg-white'>
            <h2 className='text-[22px] font-bold text-gray-800 mb-8'>
              Order Details
            </h2>

            <div className='space-y-4'>
              <div className='flex justify-between items-center'>
                <span className='text-[12px] font-bold text-gray-700'>
                  Quantity
                </span>
                <InputNumber
                  min={1}
                  value={quantity}
                  onChange={(val) => setQuantity(val || 1)}
                  size='small'
                  className='w-16 rounded-sm bg-gray-50/50'
                />
              </div>

              <div className='space-y-3.5 text-[12px] pt-2'>
                <div className='flex justify-between'>
                  <span className='text-gray-400 font-medium'>Color</span>
                  <span className='font-bold text-gray-700'>
                    {selectedColor}
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-gray-400 font-medium'>Size</span>
                  <span className='font-bold text-gray-700'>
                    {selectedSize}
                  </span>
                </div>

                {/* Detailed Breakdown */}
                <div className='flex justify-between'>
                  <span className='text-gray-400 font-medium'>
                    Original Total
                  </span>
                  <span className='text-gray-400 line-through'>
                    $ {totalOriginalPrice.toLocaleString()}
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-gray-400 font-medium'>
                    Discount ({discountPercent}%)
                  </span>
                  <span className='font-bold text-red-500'>
                    - $ {totalSavings.toLocaleString()}
                  </span>
                </div>

                <div className='flex justify-between items-center pt-1'>
                  <span className='text-gray-400 font-medium'>Delivery</span>
                  <Tag className='bg-[#555] text-white border-none text-[9px] px-2 py-0.5 m-0 rounded-sm font-bold'>
                    REGULAR
                  </Tag>
                </div>
              </div>

              <Divider className='my-4' />

              <div className='flex justify-between items-center mb-6'>
                <span className='text-[18px] font-bold text-gray-800'>
                  Sub Total
                </span>
                <div className='text-right'>
                  <span className='text-[18px] font-bold text-gray-800 block'>
                    $ {finalSubTotal.toLocaleString()},00
                  </span>
                  {totalSavings > 0 && (
                    <span className='text-[11px] text-red-500 font-bold'>
                      Total Saved: $ {totalSavings.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              <div className='flex flex-col gap-3'>
                <Button
                  onClick={handleBuyNow}
                  type='primary'
                  block
                  className='h-12 text-[13px] font-bold bg-[#1890ff] rounded-md shadow-none hover:opacity-90 active:scale-[0.98] transition-transform'
                >
                  Buy Now
                </Button>
                <Button
                  icon={<ShoppingOutlined />}
                  block
                  className='h-12 text-[13px] font-bold text-[#1890ff] border-[#1890ff] rounded-md hover:bg-blue-50 active:scale-[0.98] transition-transform'
                >
                  Add To Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductContent
