'use client'

import { useGetAllBrandQuery } from '@/redux/APIs/brands/brandAPIs'
import { IProduct } from '@/types/type.product'
import { DownOutlined } from '@ant-design/icons'
import { Checkbox, Collapse, Slider } from 'antd'
import { useState } from 'react'
import { getDynamicFilters } from './filterConstants'

const { Panel } = Collapse

// --- TYPE DEFINITIONS ---
type FilterState = {
  brands?: string[]
  rating?: number[]
  price?: { min: number; max: number }
  [key: string]: any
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
  // 1. DATA & LOGIC
  const { data: brandData } = useGetAllBrandQuery({
    category: categorySlug,
    pollingInterval: 60000,
  })

  const availableBrands = brandData?.brands || []
  const productType = product?.productType || ''
  const dynamicFilters = getDynamicFilters(productType!)

  // 2. STATE MANAGEMENT
  const allKeys = [
    'price',
    'brand',
    'rating',
    ...dynamicFilters.map(f => f.key),
  ]
  const [activeKeys, setActiveKeys] = useState<string[]>(allKeys)

  // 3. HANDLERS
  const handleCollapseChange = (keys: string | string[]) => {
    setActiveKeys(typeof keys === 'string' ? [keys] : keys)
  }

  const handleFilterChange = (key: string, values: any[]) => {
    setFilters({ ...filters, [key]: values })
  }

  const onChangePrice = (value: number[]) => {
    setFilters({ ...filters, price: { min: value[0], max: value[1] } })
  }

  // =========================================================
  // 🎨 CHILD TREE ITEM (Inner Level)
  // =========================================================
  const ChildTreeItem = ({
    isLast,
    label,
    value,
  }: {
    isLast: boolean
    label: string
    value: string | number
  }) => (
    <div className="relative flex items-center pl-[28px] py-[4px] group transition-colors hover:bg-gray-50 rounded-r-md -ml-2 pr-2 cursor-pointer">
      {/* ─── Child Vertical Line ─── */}
      <span
        className={`absolute left-[14px] top-0 w-[1px] bg-gray-300 group-hover:bg-gray-400 transition-colors ${
          isLast ? 'h-[50%]' : 'h-full'
        }`}
      ></span>

      {/* ─── Child Horizontal Line ─── */}
      <span className="absolute left-[14px] top-[50%] w-[10px] h-[1px] bg-gray-300 group-hover:bg-gray-400 transition-colors"></span>

      {/* ─── Checkbox & Label ─── */}
      <Checkbox value={value} className="w-full custom-checkbox z-10">
        <span className="text-[14px] text-gray-600 ml-2 font-medium group-hover:text-gray-900 transition-colors leading-tight select-none">
          {label}
        </span>
      </Checkbox>
    </div>
  )

  // =========================================================
  // 🎨 PARENT HEADER COMPONENT (Root Level)
  // =========================================================
  const RootHeader = ({
    title,
    count,
    itemKey,
    isLastPanel,
  }: {
    title: string
    count?: number
    itemKey: string
    isLastPanel?: boolean
  }) => {
    const isActive = activeKeys.includes(itemKey)

    return (
      <div className="relative flex items-center w-full select-none group h-full">
        {/* ─── Root Connector Lines (Outside the Panel) ─── 
            These lines connect the Main Trunk to this Header 
        */}
        <div className="absolute -left-[24px] top-1/2 -mt-px w-[16px] h-[1px] bg-gray-300"></div>

        {/* Cover the bottom part of the vertical line if this is the last panel 
            to make it look like an 'L' shape instead of a 'T'
        */}
        {isLastPanel && (
          <div className="absolute -left-[25px] top-1/2 h-[50px] w-[2px] bg-white"></div>
        )}

        <div className="flex items-center justify-between w-full pl-2">
          <span className="text-[15px] font-bold text-gray-800 tracking-wide group-hover:text-black transition-colors">
            {title}
          </span>
          <div className="flex items-center gap-2">
            {count !== undefined && count > 0 && (
              <span className="text-[10px] text-gray-500 bg-gray-100 border border-gray-200 px-1.5 py-0.5 rounded font-semibold">
                {count}
              </span>
            )}
            <DownOutlined
              className={`text-[11px] text-gray-400 transition-transform duration-300 ease-in-out transform ${
                isActive ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <aside
      className={`relative w-full bg-white rounded-lg border border-gray-100 shadow-sm pl-4 py-2 ${className} filter-sidebar-wrapper`}
    >
      {/* ─── MAIN ROOT TRUNK ─── 
          The continuous vertical line running down the left side 
      */}
      <div className="absolute left-[16px] top-[24px] bottom-[24px] w-[1px] bg-gray-300"></div>

      {/* 🎨 CSS OVERRIDES */}
      <style jsx global>{`
        /* --- Collapse Styling --- */
        .filter-sidebar-wrapper .ant-collapse-ghost > .ant-collapse-item {
          border-bottom: none; /* Removed borders to emphasize tree lines */
          margin-bottom: 4px;
        }

        /* Header Padding */
        .filter-sidebar-wrapper .ant-collapse-header {
          padding: 8px 16px 8px 8px !important; /* Adjusted for lines */
          align-items: center !important;
          background: transparent !important;
        }

        /* Content Box - Indented */
        .filter-sidebar-wrapper .ant-collapse-content-box {
          padding: 0 16px 12px 24px !important; /* Indented for hierarchy */
          border-left: 1px solid transparent; /* Placeholder */
        }

        /* --- Checkbox Customization --- */
        .filter-sidebar-wrapper .ant-checkbox-inner {
          border-color: #d1d5db;
          border-radius: 4px;
          width: 16px;
          height: 16px;
        }
        .filter-sidebar-wrapper .ant-checkbox-checked .ant-checkbox-inner {
          background-color: #1f2937;
          border-color: #1f2937;
        }
        .filter-sidebar-wrapper
          .ant-checkbox-wrapper:hover
          .ant-checkbox-inner {
          border-color: #1f2937;
        }
        .filter-sidebar-wrapper .ant-checkbox + span {
          padding-left: 0;
        }

        /* --- Custom Scrollbar --- */
        .custom-tree-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .custom-tree-scroll::-webkit-scrollbar-thumb {
          background-color: #e5e7eb;
          border-radius: 10px;
        }
      `}</style>

      <Collapse
        activeKey={activeKeys}
        onChange={handleCollapseChange}
        ghost
        expandIcon={() => null}
        destroyInactivePanel={false}
      >
        {/* ================= 1. PRICE RANGE ================= */}
        <Panel
          header={<RootHeader title="Price Range" itemKey="price" />}
          key="price"
        >
          <div className="px-1 pt-2 pb-1 pl-4 relative">
            {/* Connector line for content */}
            <div className="absolute left-[0px] top-0 bottom-1/2 w-[1px] bg-gray-200"></div>

            {/* @ts-ignore */}
            <Slider
              range
              defaultValue={[0, 100000]}
              max={100000}
              onChange={onChangePrice}
              trackStyle={{ backgroundColor: '#1f2937', height: 4 }}
              handleStyle={{
                borderColor: '#1f2937',
                backgroundColor: '#fff',
                opacity: 1,
                boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
                height: 14,
                width: 14,
                marginTop: -5,
              }}
              railStyle={{ backgroundColor: '#e5e7eb', height: 4 }}
            />
            <div className="flex justify-between text-[12px] text-gray-500 mt-2 font-medium">
              <span className="bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
                0 ৳
              </span>
              <span className="bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
                100K+ ৳
              </span>
            </div>
          </div>
        </Panel>

        {/* ================= 2. BRANDS ================= */}
        <Panel
          header={
            <RootHeader
              title="Brands"
              count={availableBrands.length}
              itemKey="brand"
            />
          }
          key="brand"
        >
          <div className="max-h-[260px] overflow-y-auto custom-tree-scroll pr-1 relative">
            {/* Vertical connector line for the children group */}
            <div className="absolute left-[7px] top-0 bottom-4 w-[1px] bg-gray-200"></div>

            <Checkbox.Group
              className="w-full flex flex-col"
              onChange={vals => handleFilterChange('brands', vals)}
              value={filters.brands}
            >
              {availableBrands.length > 0 ? (
                availableBrands.map((brand: any, index: number) => (
                  <ChildTreeItem
                    key={brand.id}
                    value={brand.id}
                    label={brand.brandName}
                    isLast={index === availableBrands.length - 1}
                  />
                ))
              ) : (
                <div className="pl-6 text-[13px] text-gray-400 italic py-1">
                  No brands found
                </div>
              )}
            </Checkbox.Group>
          </div>
        </Panel>

        {/* ================= 3. RATING ================= */}
        <Panel
          header={<RootHeader title="Rating" itemKey="rating" />}
          key="rating"
        >
          <div className="relative">
            <div className="absolute left-[7px] top-0 bottom-4 w-[1px] bg-gray-200"></div>
            <Checkbox.Group
              className="w-full flex flex-col"
              onChange={vals => handleFilterChange('rating', vals)}
              value={filters.rating}
            >
              {[5, 4, 3, 2, 1].map((star, index) => (
                <ChildTreeItem
                  key={star}
                  value={star}
                  label={`${star} Stars & Up`}
                  isLast={index === 4}
                />
              ))}
            </Checkbox.Group>
          </div>
        </Panel>

        {/* ================= 4. DYNAMIC FILTERS ================= */}
        {dynamicFilters.map((filter, index) => (
          <Panel
            header={
              <RootHeader
                title={filter.label}
                count={filter.options.length}
                itemKey={filter.key}
                // Check if this is truly the last item in the whole sidebar
                isLastPanel={index === dynamicFilters.length - 1}
              />
            }
            key={filter.key}
          >
            <div className="max-h-[200px] overflow-y-auto custom-tree-scroll pr-1 relative">
              <div className="absolute left-[7px] top-0 bottom-4 w-[1px] bg-gray-200"></div>
              <Checkbox.Group
                className="w-full flex flex-col"
                onChange={vals => handleFilterChange(filter.key, vals)}
                value={filters[filter.key]}
              >
                {filter.options.map((option, idx) => (
                  <ChildTreeItem
                    key={`${filter.key}-${option.value}`}
                    value={option.value}
                    label={option.label}
                    isLast={idx === filter.options.length - 1}
                  />
                ))}
              </Checkbox.Group>
            </div>
          </Panel>
        ))}
      </Collapse>
    </aside>
  )
}

export default FilterSidebar
