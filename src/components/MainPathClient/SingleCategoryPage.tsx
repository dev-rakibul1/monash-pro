// components/MainPathClient/SingleCategoryPage.tsx
'use client'

import { useDebounce } from '@/hooks/useDebounce'
import { useGetSingleCategoryBySlugQuery } from '@/redux/APIs/categories/categoriesAPIs'
import { useState } from 'react'

// Components
import FilterSidebar from '@/filters/FilterSidebar'
import CustomPagination from '@/ui/CustomPagination'
import ProductSkeleton from '@/ui/skeletons/ProductSkeleton'
import ProductCard from '../products/cards/ProductCard'

// Icons & UI
import MiniSearch from '@/filters/MiniSearch'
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
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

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
  const { data, isLoading, isError, isFetching } =
    useGetSingleCategoryBySlugQuery({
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

  // Pagination Handler
  const handlePageChange = (newPage: number) => setPage(newPage)
  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit)
    setPage(1)
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="box-container mx-auto px-4 py-6">
        {/* --- Top Bar: Title & Mobile Actions --- */}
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
            {/* Mobile Filter Button */}
            {/* ✅ FIXED: Hidden on 992px and up, Visible below 992px */}
            <Button
              className="min-[992px]:hidden flex items-center gap-2"
              icon={<FilterOutlined />}
              onClick={() => setIsDrawerOpen(true)}
            >
              Filters
            </Button>
          </div>
        </div>

        <div className="flex gap-6 items-start">
          {/* --- LEFT: Desktop Sidebar --- */}
          {/* ✅ FIXED: Hidden below 992px, Visible on 992px and up */}
          <aside className="hidden min-[992px]:block w-72 shrink-0 sticky top-24">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </aside>

          {/* --- LEFT: Mobile Drawer (Off-canvas) --- */}
          <Drawer
            title="Filter Products"
            placement="left"
            onClose={() => setIsDrawerOpen(false)}
            open={isDrawerOpen}
            width={300}
            bodyStyle={{ padding: 0, background: '#f9fafb' }}
          >
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              className="border-none shadow-none"
            />
          </Drawer>

          {/* --- RIGHT: Product Area --- */}
          <div className="flex-1 w-full">
            {/* 1. Mini Search Component (Separated) */}
            <MiniSearch
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              setPage={setPage}
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
            />

            {/* 2. Product Grid */}
            <div className="min-h-[500px]">
              {isLoading || isFetching ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {[...Array(8)].map((_, i) => (
                    <ProductSkeleton key={i} />
                  ))}
                </div>
              ) : products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {products.map((product: any) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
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

            {/* 3. Custom Pagination */}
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
