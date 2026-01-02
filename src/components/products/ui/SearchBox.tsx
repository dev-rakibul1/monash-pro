'use client'

import { IProduct } from '@/types/type.product'
import {
  CloseOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import { Button, Input, Space } from 'antd'

// Define the props interface
interface SearchBoxProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  isLoading: boolean
  products: IProduct[]
  clearSearch: () => void
  hasSearchValue: boolean
  debouncedSearchTerm: string
}

function SearchBox({
  searchTerm,
  setSearchTerm,
  isLoading,
  products,
  clearSearch,
  hasSearchValue,
  debouncedSearchTerm,
}: SearchBoxProps) {
  return (
    <div style={{ padding: '16px 0' }}>
      <Space direction='vertical' style={{ width: '100%' }} size='middle'>
        {/* Search row with input and buttons */}
        <Space wrap style={{ width: '100%', justifyContent: 'flex-start' }}>
          {/* Search Input */}
          <Input
            type='text'
            placeholder='Search products...'
            value={searchTerm}
            style={{ width: '300px' }}
            onChange={(event) => setSearchTerm(event.target.value)}
            prefix={<SearchOutlined style={{ color: 'rgba(0,0,0,.45)' }} />}
            suffix={
              hasSearchValue && (
                <CloseOutlined
                  onClick={clearSearch}
                  style={{
                    color: 'rgba(0,0,0,.45)',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                />
              )
            }
            allowClear={false}
          />

          {/* Action Buttons */}
          <Space>
            {/* Clear Search Button */}
            {hasSearchValue && (
              <Button icon={<CloseOutlined />} onClick={clearSearch}>
                Clear Search
              </Button>
            )}

            {/* Reset Filters Button */}
            <Button
              type='primary'
              icon={<ReloadOutlined />}
              onClick={clearSearch}
              disabled={!hasSearchValue}
            >
              Reset All
            </Button>
          </Space>
        </Space>

        {/* Search Results Info */}
        {hasSearchValue && (
          <div style={{ fontSize: '14px', color: '#666' }}>
            {isLoading ? (
              'Searching...'
            ) : (
              <>
                Found {products.length} result{products.length !== 1 ? 's' : ''}
                {debouncedSearchTerm && ` for "${debouncedSearchTerm}"`}
              </>
            )}
          </div>
        )}
      </Space>
    </div>
  )
}

export default SearchBox
