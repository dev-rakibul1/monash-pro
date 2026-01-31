// components/ui/CustomPagination.tsx
'use client'

import { Input, Select } from 'antd'
import { useState } from 'react'

type PaginationProps = {
  currentPage: number
  totalPage: number
  onPageChange: (page: number) => void
  limit: number
  onLimitChange: (limit: number) => void
}

const CustomPagination = ({
  currentPage,
  totalPage,
  onPageChange,
  limit,
  onLimitChange,
}: PaginationProps) => {
  const [jumpPage, setJumpPage] = useState<string>('')

  const handleJump = () => {
    const pageNumber = Number(jumpPage)
    if (pageNumber >= 1 && pageNumber <= totalPage) {
      onPageChange(pageNumber)
      setJumpPage('') // Clear input after jumping
    }
  }

  // Improved Logic for page numbers (Cleaned up code, same result)
  const getPageNumbers = () => {
    const pages = []
    if (totalPage <= 6) {
      for (let i = 1; i <= totalPage; i++) pages.push(i)
    } else {
      if (currentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, '...', totalPage)
      } else if (currentPage >= totalPage - 3) {
        pages.push(
          1,
          '...',
          totalPage - 4,
          totalPage - 3,
          totalPage - 2,
          totalPage - 1,
          totalPage,
        )
      } else {
        pages.push(
          1,
          '...',
          currentPage - 1,
          currentPage,
          currentPage + 1,
          '...',
          totalPage,
        )
      }
    }
    return pages
  }

  return (
    <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 mt-10 bg-white p-4 rounded-sm border border-gray-100">
      {/* 1. Limit Selector (Left) */}
      <div className="flex items-center gap-2 text-sm text-gray-600 w-full md:w-auto justify-center md:justify-start">
        <span>Show:</span>
        <Select
          value={limit}
          className="!h-8" // Force height to match buttons
          style={{ width: 70 }}
          onChange={onLimitChange}
          options={[
            { value: 10, label: '10' },
            { value: 50, label: '50' },
            { value: 100, label: '100' },
            { value: 500, label: '500' },
          ]}
        />
      </div>

      {/* 2. Pagination Buttons (Center) */}
      <div className="flex items-center gap-1.5 w-full md:w-auto justify-center">
        {/* PREV */}
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="h-8 px-3 text-sm bg-gray-50 border border-gray-200 rounded text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Prev
        </button>

        {/* NUMBERS */}
        <div className="flex gap-1">
          {getPageNumbers().map((page, idx) => (
            <button
              key={idx}
              disabled={page === '...'}
              onClick={() => typeof page === 'number' && onPageChange(page)}
              className={`
                h-8 min-w-[32px] px-1 flex items-center justify-center rounded text-sm font-medium transition-all border
                ${
                  page === currentPage
                    ? 'bg-blue-600 border-blue-600 text-white' // Active Design
                    : page === '...'
                      ? 'border-transparent text-gray-400 cursor-default bg-transparent' // Ellipsis
                      : 'bg-white border-transparent text-gray-600 hover:bg-gray-100 hover:text-black' // Default
                }
              `}
            >
              {page}
            </button>
          ))}
        </div>

        {/* NEXT */}
        <button
          disabled={currentPage === totalPage}
          onClick={() => onPageChange(currentPage + 1)}
          className="h-8 px-3 text-sm bg-gray-50 border border-gray-200 rounded text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Next
        </button>
      </div>

      {/* 3. Jump to Page (Right) */}
      <div className="flex items-center gap-2 w-full md:w-auto justify-center md:justify-end">
        <span className="text-sm text-gray-500 whitespace-nowrap">Go to:</span>
        <Input
          type="number"
          min={1}
          max={totalPage}
          value={jumpPage}
          onChange={e => setJumpPage(e.target.value)}
          onPressEnter={handleJump}
          className="!h-8 !w-16 !text-sm !text-center" // Force height and alignment
        />
        <button
          onClick={handleJump}
          disabled={!jumpPage}
          className="h-8 px-3 text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100 rounded hover:bg-blue-100 hover:border-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Go
        </button>
      </div>
    </div>
  )
}

export default CustomPagination
