'use client'

import { IProduct } from '@/types/type.product'
import { Heart, Minus, Plus, ShoppingCart, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { calculatePricing } from './cartUtils'
import { useProductLogic } from './useCartLogic'

const ProductCard = ({ product }: { product: IProduct }) => {
  const {
    handleWishlist,
    handleBuyNow,
    addToCart,
    removeFromCart,
    products,
    wishlistItems,
  } = useProductLogic(product)

  const { discountPrice, hasDiscount, isOutOfStock } = calculatePricing(product)
  const cartItem = products.find(item => item.id === product.id)
  const isWishlisted = wishlistItems.some(item => item.id === product.id)
  const cartQuantity = cartItem?.quantity || 0

  return (
    <div className="group bg-white flex flex-col h-full border border-gray-200 rounded-sm overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* 1. Image Section - Full Width Square */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50 rounded-sm">
        <Link
          href={`/products/details/${product.slug}`}
          className="block w-full h-full"
        >
          <Image
            src={product.images?.[0] || '/placeholder.jpg'}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </Link>

        {/* Labels & Wishlist */}
        <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
          {hasDiscount ? (
            <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm  uppercase">
              {product.discount}% OFF
            </span>
          ) : (
            <div />
          )}

          <button
            onClick={handleWishlist}
            className="p-1.5 bg-white rounded-sm  hover:text-red-500 transition-colors border border-gray-100"
          >
            <Heart
              size={16}
              className={`${
                isWishlisted ? 'text-red-500 fill-red-500' : 'text-gray-400'
              }`}
            />
          </button>
        </div>

        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] flex items-center justify-center">
            <span className="text-[10px] font-bold text-gray-900 border border-gray-900 px-3 py-1 uppercase bg-white rounded-sm">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* 2. Content Details */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-1">
          <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
            {product.brand || 'Premium'}
          </p>
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-gray-700">
              {product.rating || '4.8'}
            </span>
          </div>
        </div>

        <Link href={`/products/details/${product.slug}`} className="block mb-2">
          <h3 className="text-[13px] text-gray-800 font-medium leading-tight line-clamp-1 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Pricing */}
        <div className="flex items-center gap-2 mt-auto mb-4">
          <span className="text-base font-black text-gray-900">
            ${discountPrice.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-xs font-medium text-gray-400 line-through">
              ${product.sellingPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* 3. Action Buttons - Light & Rounded-sm */}
        <div className="h-9">
          {isOutOfStock ? (
            <button
              disabled
              className="w-full h-full bg-gray-50 text-gray-400 text-[10px] font-bold rounded-sm cursor-not-allowed border border-gray-200 uppercase tracking-widest"
            >
              Sold Out
            </button>
          ) : cartQuantity > 0 ? (
            <div className="flex items-center justify-between border border-gray-200 rounded-sm h-full overflow-hidden">
              <button
                onClick={removeFromCart}
                className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
              >
                <Minus size={16} strokeWidth={2} />
              </button>
              <span className="text-xs font-bold text-gray-800">
                {cartQuantity}
              </span>
              <button
                onClick={addToCart}
                disabled={cartQuantity >= product.stock}
                className="w-10 h-full flex items-center justify-center text-blue-600 hover:bg-gray-50 transition-colors"
              >
                <Plus size={16} strokeWidth={2} />
              </button>
            </div>
          ) : (
            <div className="flex gap-2 h-full">
              <button
                onClick={addToCart}
                className="text-[10px] font-bold tracking-widest flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-sm text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all uppercase"
              >
                <Plus size={14} /> Add
              </button>
              <button
                onClick={() => handleBuyNow(false)}
                className="text-[10px] font-bold tracking-widest flex-1 flex items-center justify-center gap-2 border border-blue-200 text-blue-600 rounded-sm bg-blue-50/30 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all uppercase"
              >
                <ShoppingCart size={14} /> Buy
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
