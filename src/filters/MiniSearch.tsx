// components/MainPathClient/MiniProductSearch.tsx
'use client'

import { SearchOutlined } from '@ant-design/icons'
import { Input } from 'antd'

type MiniProductSearchProps = {
  searchTerm: string
  setSearchTerm: (term: string) => void
  setPage: (page: number) => void
  sortBy: string
  setSortBy: (sort: string) => void
  sortOrder: 'asc' | 'desc'
  setSortOrder: (order: 'asc' | 'desc') => void
}

const MiniSearch = ({
  searchTerm,
  setSearchTerm,
  setPage,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
}: MiniProductSearchProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      {/* 1. Search Input */}
      <div className="flex-1 relative">
        <Input
          size="large"
          placeholder="Search in this category..."
          prefix={<SearchOutlined className="text-gray-400" />}
          value={searchTerm}
          onChange={e => {
            setSearchTerm(e.target.value)
            setPage(1) // Reset pagination on search
          }}
          className="rounded-lg border-gray-200 hover:border-blue-400 focus:border-blue-500"
        />
      </div>

      {/* 2. Sorting Dropdown */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-sm text-gray-500 hidden sm:block">Sort:</span>
        <select
          value={`${sortBy}-${sortOrder}`}
          onChange={e => {
            const [field, order] = e.target.value.split('-')
            setSortBy(field)
            setSortOrder(order as 'asc' | 'desc')
          }}
          className="h-10 px-3 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option value="createdAt-desc">Newest</option>
          <option value="sellingPrice-asc">Price: Low to High</option>
          <option value="sellingPrice-desc">Price: High to Low</option>
          <option value="rating-desc">Best Rating</option>
        </select>
      </div>
    </div>
  )
}

export default MiniSearch
