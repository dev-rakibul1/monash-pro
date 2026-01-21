'use client'

import { Skeleton, Space } from 'antd'

const Loading = () => {
  return (
    <div className="container mx-auto p-8 min-h-screen">
      {/* Navbar Placeholder */}
      <div className="mb-10 flex justify-between items-center">
        <Skeleton.Button active size="large" style={{ width: 150 }} />
        <Space>
          <Skeleton.Avatar active size="default" shape="circle" />
          <Skeleton.Avatar active size="default" shape="circle" />
        </Space>
      </div>

      {/* Hero Slider Skeleton */}
      <div className="w-full h-[300px] mb-10 bg-gray-100 rounded-xl animate-pulse flex items-center justify-center">
        <span className="text-gray-400">Loading Visuals...</span>
      </div>

      {/* Product Grid Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(item => (
          <div key={item} className="space-y-4">
            <Skeleton.Image active className="!w-full !h-[200px]" />
            <Skeleton active paragraph={{ rows: 2 }} title={false} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Loading
