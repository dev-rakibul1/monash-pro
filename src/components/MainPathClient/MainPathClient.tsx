'use client'

import { useGetSingleCategoryBySlugQuery } from '@/redux/APIs/categories/categoriesAPIs'

import { IProduct } from '@/types/type.product'
import { Checkbox, Divider, Drawer, Select, Slider, Spin } from 'antd'
import { ChevronDown, Filter, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../products/cards/ProductCard'
// import ProductCard from '../products/Cart'

type Props = {
  categorySlug?: string
}

// --- Reusable Filter Section Component (Collapsible Titles) ---
const FilterSection: React.FC<{
  title: string
  children: React.ReactNode
}> = ({ title, children }) => {
  // Simple state to make the filter sections collapsible
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-sm font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors"
        aria-expanded={isOpen}
      >
        {title}
        <ChevronDown
          size={16}
          className={`transform transition-transform duration-300 ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>
      {/* Use max-height/opacity for smooth collapse transition */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className={isOpen ? 'mt-3' : ''}>{children}</div>
      </div>
    </div>
  )
}
// -----------------------------------------------------------------

export default function MainPathClient({ categorySlug }: Props) {
  // =======================================================
  // 1. STATE AND HOOKS
  // =======================================================

  const { data, isLoading } = useGetSingleCategoryBySlugQuery(categorySlug!, {
    skip: !categorySlug,
  })

  const [priceRange, setPriceRange] = useState([3000, 70000])
  const [selectedCountries, setSelectedCountries] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [showDiscount, setShowDiscount] = useState(false)
  const [itemsPerPage, setItemsPerPage] = useState(12)
  const [isFilterDrawerVisible, setIsFilterDrawerVisible] = useState(false) // State for mobile drawer

  const [mobileView, setMobileView] = useState(0)

  // ✅ Run only on the client
  useEffect(() => {
    const handleResize = () => setMobileView(window.innerWidth)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Memoize the selected filters for display
  const selectedFilters = useMemo(() => {
    const filters: string[] = []
    if (priceRange[0] !== 3000 || priceRange[1] !== 70000) {
      filters.push(
        `${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}`
      )
    }
    if (showDiscount) {
      filters.push('On Discount')
    }
    return filters.concat(selectedCountries).concat(selectedBrands)
  }, [priceRange, showDiscount, selectedCountries, selectedBrands])

  // =======================================================
  // 2. EARLY RETURN CONDITIONS
  // =======================================================

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Spin size="small" tip="Loading products..." />
        </div>
      </div>
    )

  // if (isError)
  //   return (
  //     <div className='min-h-screen flex items-center justify-center bg-white'>
  //       <div className='text-center'>
  //         <p className='text-red-600 font-medium'>
  //           Oops! Error loading products. Please try again.
  //         </p>
  //       </div>
  //     </div>
  //   )

  // =======================================================
  // 3. LOGIC & DATA
  // =======================================================

  const productData = data?.data?.products || []
  const category = data?.data

  // Mock filter data
  const countries = ['Brazil', 'India', 'Italy', 'Indonesia']
  const brands = [
    'Coffee Club',
    'Coffesso',
    'Jardin',
    'Carte Noire',
    'Lavazza',
    'Tasty Coffee',
    'Soprano Coffee',
  ]

  const clearAllFilters = () => {
    setPriceRange([3000, 70000])
    setSelectedCountries([])
    setSelectedBrands([])
    setShowDiscount(false)
    if (isFilterDrawerVisible) {
      setIsFilterDrawerVisible(false) // Close drawer on clear
    }
  }

  const removeFilter = (filter: string) => {
    if (filter === 'On Discount') {
      setShowDiscount(false)
    } else if (filter.includes(' - ')) {
      setPriceRange([3000, 70000])
    } else if (selectedCountries.includes(filter)) {
      setSelectedCountries(selectedCountries.filter(c => c !== filter))
    } else if (selectedBrands.includes(filter)) {
      setSelectedBrands(selectedBrands.filter(b => b !== filter))
    }
  }

  // --- Reusable function to render filter content (used in both sidebar and drawer) ---
  const FilterContent = () => (
    <div className="bg-white border-0 lg:border lg:border-gray-200 rounded-sm p-4 h-full overflow-y-auto">
      {/* Selected Filters Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3 border-b pb-2">
          <span className="text-lg font-bold text-gray-900">FILTERS</span>
          <button
            onClick={clearAllFilters}
            className="text-xs text-blue-600 font-medium hover:text-blue-800 flex items-center gap-1 transition-colors"
          >
            <X size={14} />
            CLEAR ALL
          </button>
        </div>
        <div className="mb-4">
          <span className="text-sm font-medium text-gray-700 block mb-2">
            APPLIED:
          </span>
          <div className="flex flex-wrap gap-2">
            {selectedFilters.length > 0 ? (
              selectedFilters.map(filter => (
                <span
                  key={filter}
                  className=" flex-wrap items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium"
                >
                  {filter}
                  <button
                    onClick={() => removeFilter(filter)}
                    className="ml-1 text-blue-800 hover:text-blue-900 transition-colors"
                  >
                    <X size={10} />
                  </button>
                </span>
              ))
            ) : (
              <span className="text-xs text-gray-500">No filters applied.</span>
            )}
          </div>
        </div>
      </div>

      <Divider className="my-4 border-t-2 border-gray-100" />

      {/* Price Range */}
      <FilterSection title="PRICE RANGE">
        <div className="flex gap-2 mb-3">
          <div className="flex-1">
            <label className="text-xs text-gray-600 mb-1 block">From</label>
            <input
              type="number"
              value={priceRange[0]}
              onChange={e =>
                setPriceRange([
                  Math.min(Number(e.target.value), priceRange[1]),
                  priceRange[1],
                ])
              }
              min={3000}
              max={70000}
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs text-gray-600 mb-1 block">To</label>
            <input
              type="number"
              value={priceRange[1]}
              onChange={e =>
                setPriceRange([
                  priceRange[0],
                  Math.max(priceRange[0], Number(e.target.value)),
                ])
              }
              min={3000}
              max={70000}
              className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow"
            />
          </div>
        </div>
        <Slider
          range
          min={3000}
          max={70000}
          value={priceRange}
          onChange={setPriceRange as (value: number[]) => void}
          className="mb-2 px-1"
        />
        <div className="flex justify-between text-xs text-gray-600">
          <span>3,000</span>
          <span>70,000+</span>
        </div>
      </FilterSection>

      <Divider className="my-4 border-t-2 border-gray-100" />

      {/* Country Filter */}
      <FilterSection title="COUNTRY">
        <div className="space-y-2">
          {countries.map(country => (
            <div key={country} className="flex items-center">
              <Checkbox
                checked={selectedCountries.includes(country)}
                onChange={e => {
                  if (e.target.checked) {
                    setSelectedCountries([...selectedCountries, country])
                  } else {
                    setSelectedCountries(
                      selectedCountries.filter(c => c !== country)
                    )
                  }
                }}
                className="text-sm text-gray-700"
              >
                {country}
              </Checkbox>
            </div>
          ))}
        </div>
      </FilterSection>

      <Divider className="my-4 border-t-2 border-gray-100" />

      {/* Brand Filter */}
      <FilterSection title="BRAND">
        <div className="space-y-2">
          {brands.map(brand => (
            <div key={brand} className="flex items-center">
              <Checkbox
                checked={selectedBrands.includes(brand)}
                onChange={e => {
                  if (e.target.checked) {
                    setSelectedBrands([...selectedBrands, brand])
                  } else {
                    setSelectedBrands(selectedBrands.filter(b => b !== brand))
                  }
                }}
                className="text-sm text-gray-700"
              >
                {brand}
              </Checkbox>
            </div>
          ))}
        </div>
      </FilterSection>

      <Divider className="my-4 border-t-2 border-gray-100" />

      {/* Discount Filter */}
      <FilterSection title="PROMOTIONS">
        <div className="flex items-center">
          <Checkbox
            checked={showDiscount}
            onChange={e => setShowDiscount(e.target.checked)}
            className="text-sm text-gray-700"
          >
            Products with discount
          </Checkbox>
        </div>
      </FilterSection>
    </div>
  )
  // -------------------------------------------------------------------------

  // =======================================================
  // 4. MAIN JSX RENDER
  // =======================================================

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb - DYNAMICALLY UPDATED SECTION 👇 */}
      <div className="bg-white border-b border-gray-100">
        <div className="box-container py-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            {/* Home Link */}
            <span className="hover:text-blue-600 cursor-pointer">
              {/* Replace with <Link href="/">Home</Link> */}
              Home
            </span>
            <span>›</span>

            {/* Dynamic Category Link */}
            {category?.name && (
              <>
                <span
                  className="hover:text-blue-600 cursor-pointer"
                  // Replace with <Link href={`/categories/${categorySlug}`}>{category.name}</Link>
                >
                  {category.name}
                </span>
                <span>›</span>
              </>
            )}

            {/* Current Page (Always Products) */}
            <span className="font-medium text-gray-900">Products</span>
          </div>
        </div>
      </div>

      {/* <div className='bg-white border-b border-gray-100'>
        <div className='box-container py-3'>
          <div className='flex items-center gap-2 text-sm text-gray-600'>
            <span className='hover:text-blue-600 cursor-pointer'>Home</span>
            <span>›</span>
            <span className='hover:text-blue-600 cursor-pointer'>
              {category?.name || 'Category'}
            </span>
            <span>›</span>
            <span className='font-medium text-gray-900'>Products</span>
          </div>
        </div>
      </div> */}

      <div className="box-container py-6">
        {/* <h1 className='text-3xl font-extrabold text-gray-900 mb-6'>
          {category?.name || 'All Products'}
        </h1> */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* 🎯 Desktop Filters Sidebar (Visible from 1024px/lg and up) */}
          {/* The key classes are 'hidden' and 'lg:block' */}

          <div className={`${mobileView < 992 ? 'hidden' : 'block'}`}>
            <FilterContent />
          </div>

          {/* Products Grid and Header */}
          <div className="flex-1 border border-gray-200 rounded-sm p-2">
            {/* Mobile Filter Button & Products Header */}
            <div className="flex items-center justify-between mb-6 p-3 lg:p-0 bg-white lg:bg-transparent rounded-sm shadow-sm lg:shadow-none border border-gray-200 lg:border-0">
              {/* 🎯 Mobile Filter Button (Visible only below 1024px/lg) */}
              {/* The key class is 'lg:hidden' */}
              <button
                onClick={() => setIsFilterDrawerVisible(true)}
                className="lg:hidden flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors py-2 px-3 rounded-sm bg-blue-50"
              >
                <Filter size={16} />
                Filter ({selectedFilters.length})
              </button>

              {/* Desktop product count */}
              <div className="hidden lg:flex items-center gap-2">
                <Filter size={16} className="text-gray-500" />
                <span className="text-sm text-gray-600 font-medium">
                  Showing {productData.length} products
                </span>
              </div>

              {/* Items Per Page Select */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show:</span>
                <Select
                  size="small"
                  value={itemsPerPage}
                  onChange={setItemsPerPage}
                  style={{ width: 150 }}
                  options={[
                    { value: 12, label: '12 items per page' },
                    { value: 24, label: '24 items per page' },
                    { value: 48, label: '48 items per page' },
                  ]}
                  className="text-sm"
                />
              </div>
            </div>

            <p className="text-sm text-gray-600 font-medium lg:hidden mb-4">
              Showing **{productData.length} products**
            </p>

            {/* Products Grid */}
            {productData.length > 0 ? (
              // Adjusted grid columns for responsive view
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:lg:grid-cols-4 gap-4">
                {productData.map((product: IProduct) => (
                  <div
                    key={product.id}
                    className="bg-white border border-gray-200  transition-shadow duration-300"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-sm shadow-sm">
                <p className="text-gray-600 text-lg font-medium">
                  😔 No products found matching your criteria.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                >
                  Clear all filters to see more products
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 🎯 Mobile Filter Drawer (Sidebar equivalent for small screens) */}
      <Drawer
        title={<span className="text-xl font-bold">Filter Products</span>}
        placement="left"
        onClose={() => setIsFilterDrawerVisible(false)}
        open={isFilterDrawerVisible}
        width="85%"
        className="lg:hidden" // Only visible below the LG breakpoint
        bodyStyle={{ padding: '0' }}
        footer={
          <div className="flex justify-between p-3 border-t">
            <button
              onClick={clearAllFilters}
              className="flex-1 text-sm font-medium text-red-600 py-2 rounded-sm hover:bg-red-50 transition-colors"
            >
              Clear All
            </button>
            <button
              onClick={() => setIsFilterDrawerVisible(false)}
              className="flex-1 text-sm font-medium text-white bg-blue-600 py-2 rounded-sm ml-2 hover:bg-blue-700 transition-colors"
            >
              Show Products
            </button>
          </div>
        }
      >
        <FilterContent />
      </Drawer>
    </div>
  )
}
