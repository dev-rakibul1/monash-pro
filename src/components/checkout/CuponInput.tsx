import { Button, Input, message } from 'antd'
import React, { useState } from 'react'

interface CouponInputProps {
  onApply?: (code: string) => Promise<void> | void
  placeholder?: string
  className?: string
}

const CouponInput: React.FC<CouponInputProps> = ({
  onApply,
  placeholder = 'Enter coupon code',
  className = '',
}) => {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)

  const handleApply = async () => {
    if (!code.trim()) {
      message.warning('Please enter a coupon code')
      return
    }
    try {
      setLoading(true)
      await Promise.resolve(onApply?.(code) ?? undefined)
      message.success('Coupon applied')
      // keep input value or clear depending on your UX preference:
      // setCode('')
    } catch (err) {
      message.error((err as Error)?.message ?? 'Failed to apply coupon')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`mt-0 p-0 ${className}`}>
      <div className='flex gap-2'>
        <Input
          placeholder={placeholder}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onPressEnter={handleApply}
          className='rounded'
        />
        <Button
          type='primary'
          className='rounded'
          loading={loading}
          onClick={handleApply}
        >
          Apply
        </Button>
      </div>
    </div>
  )
}

export default CouponInput
