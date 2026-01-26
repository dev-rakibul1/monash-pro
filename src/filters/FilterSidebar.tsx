'use client'

import { useGetAllBrandQuery } from '@/redux/APIs/brands/brandAPIs'
import { IProduct } from '@/types/type.product'
import { MinusSquareOutlined, PlusSquareOutlined } from '@ant-design/icons'
import { Checkbox, Collapse, Slider } from 'antd'

const { Panel } = Collapse

// টাইপ ডেফিনিশন
type FilterState = {
  brands?: string[] // এখন এখানে ব্র্যান্ডের ID গুলো থাকবে (e.g. ["123", "456"])
  ram?: string[]
  rom?: string[]
  rating?: number[]
  price?: { min: number; max: number }
}

type FilterProps = {
  filters: FilterState
  setFilters: (filters: FilterState) => void
  categorySlug: string
  className?: string
  product: Partial<IProduct>
}

const FilterSidebar = ({
  filters,
  setFilters,
  categorySlug,
  className,
  product,
}: FilterProps) => {
  // 1. Dynamic Brand Fetching
  const { data: brandData } = useGetAllBrandQuery({
    category: categorySlug,
    pollingInterval: 60000,
  })

  const availableBrands = brandData?.brands || []

  console.log('product', product)

  // Static Options
  const ramOptions = ['4GB', '8GB', '12GB', '16GB', '32GB']
  const romOptions = ['64GB', '128GB', '256GB', '512GB', '1TB']
  const ratingOptions = [5, 4, 3, 2, 1]

  // --- HANDLERS ---
  // ১. Brands Handler
  const onChangeBrand = (checkedValues: any[]) => {
    // checkedValues এখন ব্র্যান্ডের ID এর অ্যারে হবে
    setFilters({ ...filters, brands: checkedValues })
  }

  // ২. RAM Handler
  const onChangeRam = (checkedValues: any[]) => {
    setFilters({ ...filters, ram: checkedValues })
  }

  // ৩. ROM Handler
  const onChangeRom = (checkedValues: any[]) => {
    setFilters({ ...filters, rom: checkedValues })
  }

  // ৪. Rating Handler
  const onChangeRating = (checkedValues: any[]) => {
    setFilters({ ...filters, rating: checkedValues })
  }

  // ৫. Price Handler
  const onChangePrice = (value: number[]) => {
    setFilters({
      ...filters,
      price: { min: value[0], max: value[1] },
    })
  }

  // --- TREE HELPER ---
  const TreeItem = ({
    isLast,
    children,
  }: {
    isLast: boolean
    children: React.ReactNode
  }) => (
    <div className="relative flex items-center pl-4 py-1 text-[13px] text-gray-700 hover:text-blue-600 cursor-pointer leading-snug">
      <span
        className={`absolute left-0 top-0 w-px bg-gray-300 ${isLast ? 'h-1/2' : 'h-full'}`}
      ></span>
      <span className="absolute left-0 top-1/2 w-3 h-px bg-gray-300"></span>
      {children}
    </div>
  )

  const treeContainer = 'ml-2 pl-0 relative'

  return (
    <div
      className={`bg-white p-2 border border-gray-200 rounded-lg w-full ${className}`}
    >
      <style jsx global>{`
        .ant-collapse-ghost .ant-collapse-item .ant-collapse-header {
          padding: 8px 0px !important;
          font-size: 14px;
          font-weight: 600;
        }
        .ant-collapse-expand-icon {
          order: 2;
        }
        .ant-collapse-header-text {
          order: 1;
          flex: 1;
        }
        .ant-checkbox-wrapper {
          width: 100%;
          font-size: 13px !important;
        }
        .ant-checkbox + span {
          padding-left: 8px;
          width: 100%;
        }
      `}</style>

      <Collapse
        defaultActiveKey={['1', '2', '3', '4', '5']}
        expandIconPosition="end"
        ghost
        expandIcon={({ isActive }) =>
          isActive ? <MinusSquareOutlined /> : <PlusSquareOutlined />
        }
      >
        {/* --- 1. PRICE --- */}
        <Panel header="Price Range" key="1">
          <div className="ml-2 pl-3 border-l border-gray-300 relative px-2 pt-2 pb-4">
            {/* @ts-ignore */}
            <Slider
              range
              defaultValue={[0, 100000]}
              max={100000}
              onChange={onChangePrice}
              trackStyle={{ backgroundColor: '#2563eb' }}
              handleStyle={{ borderColor: '#2563eb' }}
            />
          </div>
        </Panel>

        {/* --- 2. BRAND --- */}
        <Panel header="Brand" key="2">
          <Checkbox.Group
            style={{ width: '100%' }}
            onChange={onChangeBrand}
            value={filters.brands}
          >
            <div className={treeContainer}>
              {availableBrands.length > 0 ? (
                availableBrands.map((brand: any, index: number) => (
                  <TreeItem
                    key={brand.id}
                    isLast={index === availableBrands.length - 1}
                  >
                    {/* ✅ এখানে value হিসেবে brand.id পাঠানো হচ্ছে */}
                    <Checkbox value={brand.id}>
                      <div className="flex justify-between w-full pr-1">
                        <span>{brand.brandName}</span>
                        <span className="text-gray-400 text-xs">
                          ({brand?._count?.products || 0})
                        </span>
                      </div>
                    </Checkbox>
                  </TreeItem>
                ))
              ) : (
                <div className="text-xs text-gray-400 pl-4">
                  No brands for this category
                </div>
              )}
            </div>
          </Checkbox.Group>
        </Panel>

        {/* --- 3. RAM --- */}
        <Panel header="RAM" key="3">
          <Checkbox.Group
            style={{ width: '100%' }}
            onChange={onChangeRam}
            value={filters.ram}
          >
            <div className={treeContainer}>
              {ramOptions.map((ram, index) => (
                <TreeItem key={ram} isLast={index === ramOptions.length - 1}>
                  <Checkbox value={ram}>{ram}</Checkbox>
                </TreeItem>
              ))}
            </div>
          </Checkbox.Group>
        </Panel>

        {/* --- 4. ROM --- */}
        <Panel header="Storage" key="4">
          <Checkbox.Group
            style={{ width: '100%' }}
            onChange={onChangeRom}
            value={filters.rom}
          >
            <div className={treeContainer}>
              {romOptions.map((rom, index) => (
                <TreeItem key={rom} isLast={index === romOptions.length - 1}>
                  <Checkbox value={rom}>{rom}</Checkbox>
                </TreeItem>
              ))}
            </div>
          </Checkbox.Group>
        </Panel>

        {/* --- 5. RATING --- */}
        <Panel header="Rating" key="5">
          <Checkbox.Group
            style={{ width: '100%' }}
            onChange={onChangeRating}
            value={filters.rating}
          >
            <div className={treeContainer}>
              {ratingOptions.map((star, index) => (
                <TreeItem
                  key={star}
                  isLast={index === ratingOptions.length - 1}
                >
                  <Checkbox value={star}>{star} Stars & Up</Checkbox>
                </TreeItem>
              ))}
            </div>
          </Checkbox.Group>
        </Panel>
      </Collapse>
    </div>
  )
}

export default FilterSidebar
