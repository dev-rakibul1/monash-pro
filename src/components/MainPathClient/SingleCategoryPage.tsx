// components/MainPathClient/SingleCategoryPage.tsx
'use client'

import { useDebounce } from '@/hooks/useDebounce'
import { useGetSingleCategoryBySlugQuery } from '@/redux/APIs/categories/categoriesAPIs'
import { useEffect, useState } from 'react'

// Components
import FilterSidebar from '@/filters/FilterSidebar'
import MiniSearch from '@/filters/MiniSearch'
import CustomPagination from '@/ui/CustomPagination'
import ProductSkeleton from '@/ui/skeletons/ProductSkeleton'
import ProductCard from '../products/cards/ProductCard'

// Icons & UI
import { FilterOutlined } from '@ant-design/icons'
import { Button, Drawer } from 'antd'

// SVG Icon
const EmptyIcon = () => (
  <svg
    className="w-16 h-16 text-gray-200 mb-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
    />
  </svg>
)

const SingleCategoryPage = ({ params }: { params: { slug: string } }) => {
  // State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  // ✅ Responsive State (Hydration Safe)
  // ডিফল্ট false রাখা নিরাপদ, useEffect এর মাধ্যমে পরে আপডেট হবে
  const [isDesktop, setIsDesktop] = useState(false)

  // Search & Pagination State
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  // ✅ WINDOW RESIZE LOGIC (Hydration Safe)
  useEffect(() => {
    // এই ফাংশনটি স্ক্রিন সাইজ চেক করবে
    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setIsDesktop(true)
        setIsDrawerOpen(false) // বড় স্ক্রিনে ড্রয়ার অটো বন্ধ হবে
      } else {
        setIsDesktop(false)
      }
    }

    // প্রথমবার লোড হওয়ার সময় চেক করা
    handleResize()

    // রিসাইজ ইভেন্ট লিসেনার যোগ করা
    window.addEventListener('resize', handleResize)

    // ক্লিনআপ ফাংশন
    return () => window.removeEventListener('resize', handleResize)
  }, []) // Empty array মানে শুধু মাউন্ট হওয়ার পর রান হবে

  // Filter State
  const [filters, setFilters] = useState<{
    minPrice?: number
    maxPrice?: number
    minRating?: number
    brand?: string
  }>({})

  const debouncedSearchTerm = useDebounce(searchTerm, 500)
  const debouncedFilters = useDebounce(filters, 500)

  // RTK Query
  const { data, isLoading, isFetching } = useGetSingleCategoryBySlugQuery({
    slug: params.slug,
    searchTerm: debouncedSearchTerm,
    page,
    limit,
    sortBy,
    sortOrder,
    ...debouncedFilters,
  })

  const category = data?.data?.category
  const products = data?.data?.products || []
  const meta = data?.meta

  const handlePageChange = (newPage: number) => setPage(newPage)
  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit)
    setPage(1)
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="box-container mx-auto px-4 py-6">
        {/* --- Top Bar --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 capitalize">
              {category?.name || params.slug.replace(/-/g, ' ')}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Showing{' '}
              <span className="font-semibold text-gray-800">
                {meta?.total || 0}
              </span>{' '}
              results
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* ✅ MOBILE FILTER BUTTON 
               - isDesktop সত্য হলে বাটন দেখাবে না (null)
               - মিথ্যা হলে দেখাবে
            */}
            {!isDesktop && (
              <Button
                className="flex items-center gap-2"
                icon={<FilterOutlined />}
                onClick={() => setIsDrawerOpen(true)}
                size="large"
              >
                Filters
              </Button>
            )}
          </div>
        </div>

        <div className="flex gap-6 items-start relative">
          {/* ✅ DESKTOP SIDEBAR
             - isDesktop সত্য হলে রেন্ডার হবে
             - মিথ্যা হলে রেন্ডার হবে না (hidden)
          */}
          {isDesktop && (
            <aside className="w-72 shrink-0 sticky top-24 z-10 block transition-all">
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </aside>
          )}

          {/* ✅ MOBILE DRAWER */}
          <Drawer
            title="Filter Products"
            placement="left"
            onClose={() => setIsDrawerOpen(false)}
            open={isDrawerOpen}
            width={300}
            styles={{ body: { padding: 0, backgroundColor: '#f9fafb' } }}
          >
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              className="border-none shadow-none bg-transparent"
            />
          </Drawer>

          {/* --- RIGHT: Content --- */}
          <div className="flex-1 w-full min-w-0">
            <MiniSearch
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              setPage={setPage}
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
            />

            <div className="min-h-[500px]">
              {isLoading || isFetching ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                  {[...Array(8)].map((_, i) => (
                    <ProductSkeleton key={i} />
                  ))}
                </div>
              ) : products.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                  {products.map((product: any) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-sm border border-gray-100  ">
                  <EmptyIcon />
                  <p className="text-gray-500 font-medium">
                    No products match your filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm('')
                      setFilters({})
                    }}
                    className="mt-3 text-blue-600 hover:underline text-sm font-medium"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>

            {meta && meta.totalPage > 1 && (
              <CustomPagination
                currentPage={page}
                totalPage={meta.totalPage}
                onPageChange={handlePageChange}
                limit={limit}
                onLimitChange={handleLimitChange}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SingleCategoryPage
