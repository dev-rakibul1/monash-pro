import { useGetAllProductQuery } from '@/redux/APIs/products/ProductsAPIs'
import { useDebounced } from '@/redux/hooks'
import { IProduct } from '@/types/type.product'
import { Spin } from 'antd'
import { useState } from 'react'
// import ProductCard from '../Cart'
import ProductCard from '../cards/ProductCard'
import SearchFilter from './Search'
import SearchBox from './SearchBox'

type IProps = {
  product: IProduct[]
  productType: string
}

// 🔹 Actual Logic Component (Consumes Context)
const MainContent = ({ product, productType }: IProps) => {
  const [sortBy, setSortBy] = useState<string>('')
  const [sortOrder, setSortOrder] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [currentSortOption, setCurrentSortOption] = useState<string>('featured')

  // ✅ Now Context works because it's inside Provider
  // const { priceRange } = usePriceRange()
  // const [minPriceRange, maxPriceRange] = priceRange

  // Debounced search
  const debouncedSearchTerm = useDebounced({
    searchQuery: searchTerm,
    delay: 600,
  })

  const handleSortChange = (sortOption: string) => {
    setCurrentSortOption(sortOption)

    switch (sortOption) {
      case 'high-to-low':
        setSortBy('sellingPrice')
        setSortOrder('asc')
        break
      case 'low-to-high':
        setSortBy('sellingPrice')
        setSortOrder('desc')
        break
      case 'rating':
        setSortBy('rating')
        setSortOrder('desc')
        break
      case 'newest':
        setSortBy('createdAt')
        setSortOrder('desc')
        break
      case 'discount':
        setSortBy('discount')
        setSortOrder('desc')
        break
      default:
        setSortBy('createdAt')
        setSortOrder('desc')
        break
    }
  }

  const query = {
    sortBy,
    sortOrder,
    searchTerm: debouncedSearchTerm,
    sort: currentSortOption,
    // minPriceRange,
    // maxPriceRange,
    productType: productType || '',
  }

  const { isLoading, data } = useGetAllProductQuery(query)
  const products = data?.data || product

  const clearSearch = () => {
    setSearchTerm('')
    setSortBy('')
    setSortOrder('')
    setCurrentSortOption('featured')
  }

  return (
    <div>
      <div style={{ marginBottom: '15px', width: '100%' }}>
        <SearchBox
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          isLoading={isLoading}
          products={products}
          clearSearch={clearSearch}
          hasSearchValue={searchTerm.length > 0}
          debouncedSearchTerm={debouncedSearchTerm}
        />

        <SearchFilter
          onSortChange={handleSortChange}
          initialSortOption={currentSortOption}
        />
      </div>

      <div className="cart-small-grid">
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <Spin size="small" className="flex items-center justify-center" />
          </div>
        ) : (
          products.map((product: IProduct) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default MainContent
