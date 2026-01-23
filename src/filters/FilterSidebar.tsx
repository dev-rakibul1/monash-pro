// components/MainPathClient/FilterSidebar.tsx
'use client'

import { DownOutlined } from '@ant-design/icons'
import { Checkbox, Collapse, Rate, Slider } from 'antd'

const { Panel } = Collapse

type FilterProps = {
  filters: any
  setFilters: (filters: any) => void
  className?: string // স্টাইলিং কাস্টমাইজ করার জন্য
}

const FilterSidebar = ({ filters, setFilters, className }: FilterProps) => {
  // Demo Data (ছবির সাথে মিল রেখে)
  const categories = [
    {
      name: 'Electronics',
      count: 860,
      children: [
        { name: 'Smartphones', count: 450 },
        { name: 'Laptops', count: 300 },
      ],
    },
    { name: 'Accessories', count: 100 },
  ]

  const brands = [
    { name: 'Samsung', count: 25 },
    { name: 'Apple', count: 15 },
    { name: 'Xiaomi', count: 10 },
    { name: 'Oppo', count: 5 },
  ]

  const rams = ['4GB', '8GB', '12GB', '16GB']
  const storage = ['64GB', '128GB', '256GB', '512GB', '1TB']

  const onChangeBrand = (checkedValues: any) => {
    setFilters({ ...filters, brand: checkedValues.join(',') })
  }

  // Ant Design Custom Style for Soft Look
  const customPanelStyle = {
    background: 'white',
    borderRadius: 8,
    border: 'none',
    marginBottom: 10,
    overflow: 'hidden',
  }

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 ${className}`}
    >
      <h2 className="text-lg font-bold text-gray-800 mb-4 px-2">Filter by</h2>

      <Collapse
        defaultActiveKey={['1', '2', '3']}
        expandIconPosition="end"
        ghost
        expandIcon={({ isActive }) => (
          <DownOutlined
            rotate={isActive ? 180 : 0}
            className="text-gray-400 text-xs"
          />
        )}
      >
        {/* --- 1. Categories (Tree Style) --- */}
        <Panel
          header={
            <span className="font-semibold text-gray-700">Categories</span>
          }
          key="1"
          style={customPanelStyle}
        >
          <div className="pl-2 space-y-2">
            {categories.map((cat, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-gray-600 hover:text-blue-600 cursor-pointer text-sm py-1">
                  <span>{cat.name}</span>
                  <span className="text-gray-400 text-xs">({cat.count})</span>
                </div>
                {/* Sub Categories */}
                {cat.children && (
                  <div className="pl-4 border-l-2 border-gray-100 mt-1 space-y-1">
                    {cat.children.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex justify-between text-gray-500 hover:text-blue-500 cursor-pointer text-xs py-1"
                      >
                        <span>{sub.name}</span>
                        <span className="text-gray-300">({sub.count})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Panel>

        {/* --- 2. Price Range --- */}
        <Panel
          header={
            <span className="font-semibold text-gray-700">Price Range</span>
          }
          key="2"
          style={customPanelStyle}
        >
          <div className="px-2">
            {/* @ts-ignore */}
            <Slider
              range
              defaultValue={[0, 5000]}
              max={10000}
              onChange={val =>
                setFilters({ ...filters, minPrice: val[0], maxPrice: val[1] })
              }
              trackStyle={{ backgroundColor: '#3b82f6' }}
              handleStyle={{ borderColor: '#3b82f6' }}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Min: ${filters.minPrice || 0}</span>
              <span>Max: ${filters.maxPrice || 10000}</span>
            </div>
          </div>
        </Panel>

        {/* --- 3. Brand --- */}
        <Panel
          header={<span className="font-semibold text-gray-700">Brand</span>}
          key="3"
          style={customPanelStyle}
        >
          <Checkbox.Group style={{ width: '100%' }} onChange={onChangeBrand}>
            <div className="flex flex-col space-y-2">
              {brands.map(brand => (
                <Checkbox
                  key={brand.name}
                  value={brand.name}
                  className="text-gray-600 text-sm"
                >
                  {brand.name}{' '}
                  <span className="text-gray-400 text-xs ml-1">
                    ({brand.count})
                  </span>
                </Checkbox>
              ))}
            </div>
          </Checkbox.Group>
        </Panel>

        {/* --- 4. RAM (Clone from image) --- */}
        <Panel
          header={<span className="font-semibold text-gray-700">RAM</span>}
          key="4"
          style={customPanelStyle}
        >
          <div className="flex flex-col space-y-2">
            {rams.map(ram => (
              <Checkbox key={ram} value={ram} className="text-gray-600 text-sm">
                {ram}
              </Checkbox>
            ))}
          </div>
        </Panel>

        {/* --- 5. Customer Rating --- */}
        <Panel
          header={
            <span className="font-semibold text-gray-700">Customer Rating</span>
          }
          key="6"
          style={customPanelStyle}
        >
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map(star => (
              <div
                key={star}
                onClick={() => setFilters({ ...filters, minRating: star })}
                className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
              >
                <Rate
                  disabled
                  defaultValue={star}
                  className="text-xs text-yellow-400"
                />
                <span className="text-xs text-gray-500">& Up</span>
              </div>
            ))}
          </div>
        </Panel>
      </Collapse>
    </div>
  )
}

export default FilterSidebar
