// components/checkout/OrderFailure.tsx
'use client'

import { ReloadOutlined } from '@ant-design/icons'
import { Button, Typography } from 'antd'
import React from 'react'

const { Title, Paragraph } = Typography

const OrderFailure: React.FC<{
  message?: string
  onRetry?: () => void
}> = ({
  message: err = 'অর্ডার ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
  onRetry,
}) => {
  return (
    <div className='p-6 bg-white rounded-sm shadow text-center'>
      <Title level={4} className='text-red-600'>
        Order Failed
      </Title>
      <Paragraph>{err}</Paragraph>
      <div className='flex justify-center'>
        <Button type='primary' icon={<ReloadOutlined />} onClick={onRetry}>
          Retry
        </Button>
      </div>
    </div>
  )
}

export default OrderFailure
