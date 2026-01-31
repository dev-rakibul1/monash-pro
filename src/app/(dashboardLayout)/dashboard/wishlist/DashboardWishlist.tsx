'use client'

import ProductCard from '@/components/products/cards/ProductCard'
import { useProductLogic } from '@/components/products/cards/useCartLogic'
import { useAppSelector } from '@/redux/hooks'
import { Heart, ShoppingBag, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

// Skeleton Loader - Simple & Lightweight
const WishlistSkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="border border-gray-100 rounded-sm animate-pulse">
        <div className="aspect-square bg-gray-50" />
        <div className="p-3 space-y-2">
          <div className="h-2.5 bg-gray-50 w-1/2 rounded-sm" />
          <div className="h-3 bg-gray-50 w-full rounded-sm" />
        </div>
      </div>
    ))}
  </div>
)

// WishlistItem Wrapper
const WishlistItem = ({ product }: { product: any }) => {
  const { handleWishlist } = useProductLogic(product)

  return (
    <div className="relative group border border-gray-100 rounded-sm bg-white transition-all hover:border-gray-200">
      {/* Small & Sharp Remove Button */}
      <button
        onClick={handleWishlist}
        className="absolute top-2 right-2 z-20 bg-white/90 backdrop-blur-sm text-gray-400 p-1 rounded-sm border border-gray-100 hover:text-red-500 hover:border-red-100 transition-all shadow-sm"
        title="Remove"
      >
        <X size={14} strokeWidth={2.5} />
      </button>
      <ProductCard product={product} />
    </div>
  )
}

const DashboardWishlist = () => {
  const [mounted, setMounted] = useState(false)
  const { wishlistItems } = useAppSelector(state => state.wishlist)

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 400)
    return () => clearTimeout(timer)
  }, [])

  // Loading State
  if (!mounted) {
    return (
      <div className="space-y-6 px-1">
        <div className="h-5 bg-gray-50 w-32 rounded-sm animate-pulse" />
        <WishlistSkeleton />
      </div>
    )
  }

  // Empty State - English
  if (!wishlistItems || wishlistItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 border border-dashed border-gray-200 rounded-sm bg-gray-50/20 font-sans">
        <div className="bg-white p-4 rounded-full shadow-sm mb-4 border border-gray-50">
          <Heart size={32} className="text-gray-200" />
        </div>
        <h3 className="text-[13px] font-bold text-gray-800 uppercase tracking-widest">
          Your wishlist is empty
        </h3>
        <p className="text-[11px] text-gray-400 mb-8 mt-1">
          You haven't added any favorite items yet.
        </p>
        <Link
          href="/products"
          className="flex items-center gap-2 text-[10px] font-bold bg-gray-900 text-white px-8 py-3 rounded-sm hover:bg-blue-600 transition-all uppercase tracking-[2px]"
        >
          <ShoppingBag size={14} /> Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6 font-sans">
      {/* Header Section */}
      <div className="flex justify-between items-center border-b border-gray-100 pb-3">
        <h2 className="text-[15px] font-black text-gray-900 uppercase tracking-tight">
          My Wishlist{' '}
          <span className="text-blue-600 ml-1 font-bold">
            ({wishlistItems.length})
          </span>
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlistItems.map(product => (
          <WishlistItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default DashboardWishlist
