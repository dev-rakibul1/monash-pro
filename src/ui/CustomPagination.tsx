// components/ui/CustomPagination.tsx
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

  // Logic to show pages like: 1 ... 4 5 6 ... 100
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
    <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mt-10 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
      {/* 1. Limit Selector */}
      <div className="flex items-center gap-2 text-sm text-gray-600 order-2 lg:order-1">
        <span>Show:</span>
        <Select
          value={limit}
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

      {/* 2. Pagination Buttons */}
      <div className="flex items-center gap-2 order-1 lg:order-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="px-3 py-1.5 text-sm bg-gray-50 border rounded hover:bg-blue-50 disabled:opacity-50 transition-all"
        >
          Prev
        </button>

        <div className="flex gap-1">
          {getPageNumbers().map((page, idx) => (
            <button
              key={idx}
              disabled={page === '...'}
              onClick={() => typeof page === 'number' && onPageChange(page)}
              className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-all ${
                page === currentPage
                  ? 'bg-blue-600 text-white'
                  : page === '...'
                    ? 'text-gray-400 cursor-default'
                    : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          disabled={currentPage === totalPage}
          onClick={() => onPageChange(currentPage + 1)}
          className="px-3 py-1.5 text-sm bg-gray-50 border rounded hover:bg-blue-50 disabled:opacity-50 transition-all"
        >
          Next
        </button>
      </div>

      {/* 3. Jump to Page (Input) */}
      <div className="flex items-center gap-2 order-3">
        <span className="text-sm text-gray-500">Go to:</span>
        <Input
          type="number"
          min={1}
          max={totalPage}
          value={jumpPage}
          onChange={e => setJumpPage(e.target.value)}
          onPressEnter={handleJump} // Hit enter to go
          className="w-16 h-8 text-sm"
        />
        <button
          onClick={handleJump}
          disabled={!jumpPage}
          className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"
        >
          Go
        </button>
      </div>
    </div>
  )
}

export default CustomPagination
