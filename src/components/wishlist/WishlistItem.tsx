'use client'

import { useProductLogic } from '@/components/products/cards/useCartLogic'
import { IProduct } from '@/types/type.product'
import {
    DeleteOutlined,
    HeartFilled,
    ShoppingOutlined,
} from '@ant-design/icons'
import { Button, Tag } from 'antd'
import Image from 'next/image'

interface WishlistItemProps {
  product: IProduct
}

const WishlistItem = ({ product }: WishlistItemProps) => {
  const { addToCart, handleWishlist } = useProductLogic(product)

  return (
    <div
      key={product.id}
      className="w-full p-4 mb-4 hover:  transition-all duration-300 border border-gray-200/60 hover:border-pink-200/80 rounded-sm bg-white/80 backdrop-blur-sm"
    >
      <div className="flex gap-4 items-start">
        {/* Product Image with Heart Badge */}
        <div className="flex-shrink-0 relative">
          <div className="w-20 h-20 bg-gradient-to-br from-pink-400/20 to-rose-500/20 rounded-sm p-1">
            <Image
              width={300}
              height={300}
              src={product.images?.[0] ?? '/placeholder-image.jpg'}
              alt={product?.name}
              className="w-full h-full object-cover rounded-sm"
            />
          </div>
          <Tag
            color="pink"
            className="absolute -top-2 -right-2 text-xs font-bold flex items-center gap-1  "
          >
            <HeartFilled className="text-xs" />
            Saved
          </Tag>
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col h-full justify-between">
            <div>
              <h2 className="text-base font-semibold text-gray-800 line-clamp-2 mb-2">
                {product.name}
              </h2>
              <p className="text-sm text-gray-500 mb-4 font-medium">
                ${product.sellingPrice ?? 0}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
              <Button
                type="primary"
                size="middle"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-none rounded-sm font-semibold h-11   hover:  transition-all duration-300"
                onClick={addToCart}
              >
                <ShoppingOutlined className="mr-2" />
                Add to Cart
              </Button>

              {/* Delete Button */}
              <Button
                type="text"
                danger
                size="middle"
                className="flex items-center justify-center w-11 h-11 rounded-sm hover:bg-red-50/80 group"
                onClick={handleWishlist}
                title="Remove from wishlist"
              >
                <DeleteOutlined className="text-sm group-hover:text-red-600 transition-colors duration-200" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WishlistItem
