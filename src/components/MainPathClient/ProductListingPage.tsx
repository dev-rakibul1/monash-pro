// 'use client'

// import FilterSidebar from '@/filters/FilterSidebar'
// import MobileFilterDrawer from '@/filters/MobileFilterDrawer'
// import ProductGrid from '@/filters/ProductGrid'
// import Toolbar from '@/filters/toolbar/Toolbar'
// import { useGetSingleCategoryBySlugQuery } from '@/redux/APIs/categories/categoriesAPIs'
// import { IProduct } from '@/types/type.product'
// import { useMemo, useState } from 'react'

// export default function ProductListingPage({
//   initialProducts, // We will ignore this based on your requirement
// }: {
//   initialProducts: IProduct[]
// }) {
//   // const { isLoading, data } = useGetAllProductQuery(undefined)
//   // const products = data?.data

//   const { data, isLoading } = useGetSingleCategoryBySlugQuery(categorySlug!, {
//     skip: !categorySlug,
//   })

//   // --- Global Filter State ---
//   const [filters, setFilters] = useState({
//     priceRange: [0, 100000],
//     brands: [] as string[],
//     categories: [] as string[],
//     ratings: null as number | null,
//     ram: [] as string[],
//     storage: [] as string[],
//     search: '',
//   })

//   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
//   const [sortBy, setSortBy] = useState('newest')
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false)

//   // --- 🧠 CORE LOGIC: Filtering The REDUX Data ---
//   const filteredProducts = useMemo(() => {
//     // ✅ Start with cartProducts (Redux), NOT initialProducts
//     let result = [...products]

//     // 1. Search Filter
//     if (filters.search) {
//       const q = filters.search.toLowerCase()
//       result = result.filter(
//         p =>
//           p.name.toLowerCase().includes(q) ||
//           p.brand.toLowerCase().includes(q) ||
//           (p.categoryName && p.categoryName.toLowerCase().includes(q)),
//       )
//     }

//     // 2. Brand Filter
//     if (filters.brands.length > 0) {
//       result = result.filter(p => filters.brands.includes(p.brand))
//     }

//     // 3. Category Filter
//     if (filters.categories.length > 0) {
//       // Add category logic here if needed
//     }

//     // 4. Price Range Filter
//     result = result.filter(p => {
//       const price = p.sellingPrice || p.basePrice
//       return price >= filters.priceRange[0] && price <= filters.priceRange[1]
//     })

//     // 5. Rating Filter
//     if (filters.ratings) {
//       result = result.filter(p => (p.rating || 0) >= filters.ratings!)
//     }

//     // --- SORTING ---
//     if (sortBy === 'price_asc') {
//       result.sort((a, b) => (a.sellingPrice || 0) - (b.sellingPrice || 0))
//     } else if (sortBy === 'price_desc') {
//       result.sort((a, b) => (b.sellingPrice || 0) - (a.sellingPrice || 0))
//     } else if (sortBy === 'newest') {
//       result.sort(
//         (a, b) =>
//           new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
//       )
//     }

//     return result
//   }, [ filters, sortBy]) // ✅ Dependency is now cartProducts

//   // --- Actions ---
//   const resetAllFilters = () => {
//     setFilters({
//       priceRange: [0, 100000],
//       brands: [],
//       categories: [],
//       ratings: null,
//       ram: [],
//       storage: [],
//       search: '',
//     })
//     setSortBy('newest')
//   }

//   // --- Handlers ---
//   const handleFilterChange = (key: string, value: any) => {
//     setFilters(prev => ({ ...prev, [key]: value }))
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-4">
//       <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
//         {/* Sidebar */}
//         <aside className="hidden lg:block w-64 flex-shrink-0">
//           <FilterSidebar
//             filters={filters}
//             onFilterChange={handleFilterChange}
//             onReset={resetAllFilters}
//           />
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1">
//           <Toolbar
//             productCount={filteredProducts.length}
//             viewMode={viewMode}
//             setViewMode={setViewMode}
//             sortBy={sortBy}
//             setSortBy={setSortBy}
//             onOpenDrawer={() => setIsDrawerOpen(true)}
//             onSearch={val => handleFilterChange('search', val)}
//             products={products}
//           />

//           {/* ✅ Displaying the Filtered REDUX Products */}
//           <ProductGrid products={filteredProducts} viewMode={viewMode} />
//         </main>

//         {/* Mobile Drawer */}
//         <MobileFilterDrawer
//           isOpen={isDrawerOpen}
//           onClose={() => setIsDrawerOpen(false)}
//         >
//           <FilterSidebar
//             filters={filters}
//             onFilterChange={handleFilterChange}
//             onReset={resetAllFilters}
//           />
//         </MobileFilterDrawer>
//       </div>
//     </div>
//   )
// }
