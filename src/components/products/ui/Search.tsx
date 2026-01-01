'use client'

import { FilterOutlined } from '@ant-design/icons'
import { Button, Select } from 'antd'
import { useState } from 'react'
import FilterDrawer from './FilterDrawer'

const { Option } = Select

// Define props interface
interface SearchFilterProps {
  onSortChange?: (sortOption: string) => void
  initialSortOption?: string
}

const SearchFilter = ({
  onSortChange,
  initialSortOption = 'featured',
}: SearchFilterProps) => {
  const [sortOption, setSortOption] = useState<string>(initialSortOption)
  const [filterDrawer, setFilterDrawer] = useState(false)

  const showDrawer = () => setFilterDrawer(true)
  const onClose = () => setFilterDrawer(false)

  const handleFilter = () => {
    showDrawer()
  }

  // Handle sort option change
  const handleSortChange = (value: string) => {
    setSortOption(value)
    if (onSortChange) {
      onSortChange(value) // Send the value to parent component
    }
  }

  return (
    <>
      <FilterDrawer open={filterDrawer} onClose={onClose} />

      {/* Main Product Listing */}
      <div
        style={{
          display: 'flex',
          width: '100%',
          gap: '15px',
        }}
      >
        <Select
          value={sortOption}
          onChange={handleSortChange} // Use the handler
          style={{ width: '100%' }}
        >
          <Option value='featured'>Featured</Option>
          <Option value='low-to-high'>Price: Low to High</Option>
          <Option value='high-to-low'>Price: High to Low</Option>
          <Option value='rating'>Top Rated</Option>
          <Option value='newest'>Newest</Option>
          <Option value='discount'>Best Discount</Option>
        </Select>

        {/* Filter Button */}
        <Button type='default' icon={<FilterOutlined />} onClick={handleFilter}>
          Filters
        </Button>
      </div>
    </>
  )
}

export default SearchFilter
