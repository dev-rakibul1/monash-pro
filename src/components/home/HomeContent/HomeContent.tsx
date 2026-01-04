'use client'

import ProductCard from '@/components/products/cards/ProductCard'
// import ProductCard from '@/components/products/Cart'
import {
  useGetProductsCursorQuery,
  useLazyGetProductsCursorQuery,
} from '@/redux/APIs/products/ProductsAPIs'
import { IProduct } from '@/types/type.product'
import { useCallback, useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

interface CursorResponse {
  data: IProduct[]
  meta: {
    hasMore: boolean
    nextCursor: string | null
  }
}

const HomeContent = () => {
  const [trigger, { isFetching: isFetchingNextPage }] =
    useLazyGetProductsCursorQuery()
  const [products, setProducts] = useState<IProduct[]>([])
  const [nextCursor, setNextCursor] = useState<string | null>(null)

  const { data: initialData, isLoading } = useGetProductsCursorQuery({
    take: 12,
  })

  useEffect(() => {
    if (initialData) {
      // @ts-ignore
      setProducts(initialData.data)
      // @ts-ignore
      setNextCursor(initialData.meta.nextCursor)
    }
  }, [initialData])

  const { ref, inView } = useInView({ threshold: 0, rootMargin: '600px' })

  const loadMore = useCallback(async () => {
    if (!nextCursor || isFetchingNextPage) return
    // @ts-ignore
    const { data } = await trigger({ take: 10, cursor: nextCursor })
    if (data) {
      // @ts-ignore
      setProducts(prev => [...prev, ...data.data])
      // @ts-ignore
      setNextCursor(data.meta.nextCursor)
    }
  }, [nextCursor, isFetchingNextPage, trigger])

  useEffect(() => {
    if (inView) loadMore()
  }, [inView, loadMore])

  const hasNextPage = !!nextCursor

  // --- STANDARD SKELETON ---
  const SkeletonLoader = ({ count = 6 }: { count?: number }) => (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-sm border border-gray-100 p-3 overflow-hidden"
        >
          <div className="relative w-full h-[220px] bg-gray-100 rounded-sm mb-4 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
          </div>
          <div className="space-y-3">
            <div className="h-3 w-2/3 bg-gray-100 rounded-full animate-pulse"></div>
            <div className="h-3 w-full bg-gray-100 rounded-full animate-pulse"></div>
          </div>
        </div>
      ))}
    </>
  )

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      {/* Standard Style Definition (Single Tag) 
          This prevents the "Nested styled-jsx" error.
      */}
      <style jsx global>{`
        @keyframes liquid {
          0% {
            transform: translateY(-100%);
          }
          50% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(100%);
          }
        }
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-product-fade {
          animation: fadeInUp 0.6s cubic-bezier(0.2, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="box-container px-4 py-16 sm:px-6 lg:px-8">
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 mb-7">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-[1.5px] bg-blue-600"></span>
              <span className="text-blue-600 text-[10px] font-black uppercase tracking-[0.4em]">
                Premium Selection
              </span>
            </div>
            <h1 className="text-xl font-black text-gray-900 uppercase tracking-tighter leading-[0.9]">
              Discover <span className="text-blue-600/90">Exclusive</span>{' '}
              Collections
            </h1>
            <p className="text-sm text-gray-400 font-medium leading-relaxed tracking-tight">
              A curated experience designed for the modern aesthetic. Explore
              products refined by quality and style.
            </p>
          </div>

          <div className="hidden sm:block">
            <div className="flex flex-col items-end gap-1">
              <span className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.2em]">
                Live Feed
              </span>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-100 rounded-full shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-[10px] font-black text-gray-800 uppercase tracking-widest">
                  Active Store
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* --- PRODUCT GRID --- */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-x-4 gap-y-8">
          {isLoading && products.length === 0 ? (
            <SkeletonLoader count={12} />
          ) : (
            products.map((product, idx) => (
              <div
                key={`${product.id}-${idx}`}
                className="animate-product-fade opacity-0"
                style={{ animationDelay: `${(idx % 6) * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))
          )}
          {isFetchingNextPage && <SkeletonLoader count={6} />}
        </div>

        {/* --- BOTTOM TRIGGER --- */}
        <div
          ref={ref}
          className="py-7 flex flex-col items-center justify-center relative"
        >
          {hasNextPage ? (
            <div className="flex flex-col items-center gap-8">
              <div className="relative h-20 w-[2.5px] bg-gray-100 overflow-hidden rounded-full">
                <div
                  className="absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-300"
                  style={{ animation: 'liquid 2s infinite ease-in-out' }}
                ></div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-black text-gray-900 uppercase tracking-[0.6em] ml-[0.6em]">
                  Loading
                </span>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.3em] animate-pulse">
                  New Arrivals
                </span>
              </div>
            </div>
          ) : products.length > 0 ? (
            <div className="flex flex-col items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gray-200"></div>
                <div className="w-1.5 h-1.5 rounded-full border border-gray-300"></div>
                <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gray-200"></div>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-gray-800 uppercase tracking-[0.4em] mb-4">
                  Complete
                </p>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className="group relative px-8 py-3 overflow-hidden rounded-full border border-gray-200 bg-white transition-all hover:border-blue-600"
                >
                  <div className="absolute inset-0 w-0 bg-blue-600 transition-all duration-300 ease-out group-hover:w-full"></div>
                  <span className="relative z-10 text-[9px] font-black uppercase tracking-widest text-gray-600 transition-colors duration-300 group-hover:text-white flex items-center gap-2">
                    Back to top
                  </span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default HomeContent
