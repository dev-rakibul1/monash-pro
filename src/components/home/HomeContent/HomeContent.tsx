// components/HomeContent.tsx
import ProductCard from '@/components/products/Cart'
import {
  useGetProductsCursorQuery,
  useLazyGetProductsCursorQuery,
} from '@/redux/APIs/products/ProductsAPIs'
import { IProduct } from '@/types/type.product'
import { Skeleton, Typography } from 'antd' // Skeleton যোগ করলাম
import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

// CursorResponse টাইপ (তোমার types ফাইলে রাখতে পারো)
interface CursorResponse {
  data: IProduct[]
  meta: {
    hasMore: boolean
    nextCursor: string | null
  }
}

const { Title, Paragraph } = Typography

const HomeContent = () => {
  // Lazy query with proper typing
  const [trigger, { isFetching: isFetchingNextPage }] =
    useLazyGetProductsCursorQuery()

  // Strongly typed states
  const [products, setProducts] = useState<IProduct[]>([])
  const [nextCursor, setNextCursor] = useState<string | null>(null)

  // Initial load with typing
  // @ts-ignore
  const { data: initialData, isLoading } = useGetProductsCursorQuery<
    // @ts-ignore
    { take: number },
    CursorResponse
  >({
    take: 12,
  })

  useEffect(() => {
    if (initialData) {
      setProducts(initialData.data)
      setNextCursor(initialData.meta.nextCursor)
    }
  }, [initialData])

  // Scroll trigger
  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '400px',
  })

  useEffect(() => {
    if (inView && nextCursor && !isFetchingNextPage) {
      loadMore()
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, nextCursor, isFetchingNextPage])

  const loadMore = async () => {
    // @ts-ignore
    const { data } = await trigger<
      // @ts-ignore
      { take: number; cursor: string | null },
      CursorResponse
    >({ take: 10, cursor: nextCursor })
    if (data) {
      // @ts-ignore
      setProducts((prev) => [...prev, ...data.data])
      setNextCursor(data.meta.nextCursor)
    }
  }

  const hasNextPage = !!nextCursor

  // Skeleton Loader Component (স্মার্ট UI: ৫টা প্লেসহোল্ডার কার্ড)
  const SkeletonLoader = ({ count = 5 }: { count?: number }) => (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className='bg-white rounded-lg shadow-md p-4 animate-pulse'
        >
          <Skeleton.Image className='w-full h-48 mb-4' />
          <Skeleton active paragraph={{ rows: 2 }} />
        </div>
      ))}
    </>
  )

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8'>
        {/* Header Section */}
        <div className='text-center mb-12'>
          <Title
            level={1}
            className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'
          >
            Discover <span className='text-blue-600'>Exclusive</span>{' '}
            Collections
          </Title>
          <Paragraph className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Explore our carefully curated premium products with unmatched
            quality and style.
          </Paragraph>
        </div>

        {/* Initial Loading: Skeleton instead of simple spinner */}
        {isLoading ? (
          <div className='cart-small-grid gap-8 animate-fadeIn'>
            <SkeletonLoader count={5} />
          </div>
        ) : (
          <div className='grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-5 gap-4'>
            {products.map((product) => (
              <div
                key={product.id}
                className='transform transition-all duration-300 hover:scale-105 hover:shadow-xl'
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        {/* Next Page Loading: Smooth skeleton below grid */}
        {isFetchingNextPage && (
          <div className='cart-small-grid gap-8 mt-8 animate-fadeIn'>
            <SkeletonLoader count={5} />
          </div>
        )}

        {/* Infinite Scroll Trigger + Eye-catching Spinner/Message */}
        <div
          ref={ref}
          className=' flex flex-col items-center justify-center transition-opacity duration-500 opacity-100'
        >
          {!isFetchingNextPage && hasNextPage ? (
            <p className='text-lg text-gray-500 animate-pulse font-medium'>
              নিচে স্ক্রল করুন আরও প্রোডাক্ট দেখতে...
            </p>
          ) : !hasNextPage && products.length > 0 ? (
            <div className='text-center'>
              <p className='text-gray-500 mt-2 animate-pulse'>
                আর কোনো প্রোডাক্ট নেই
              </p>
            </div>
          ) : null}
        </div>

        {/* Empty State */}
        {!isLoading && products.length === 0 && (
          <div className='text-center'>
            <p className='text-3xl text-gray-600 font-medium'>
              কোনো প্রোডাক্ট পাওয়া যায়নি
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default HomeContent
