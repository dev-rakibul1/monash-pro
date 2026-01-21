'use client'

import { Button, Result } from 'antd'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const ErrorPage = ({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) => {
  const router = useRouter()

  useEffect(() => {
    // আপনি চাইলে এখানে এররটি কোনো লগিং সার্ভিসে (যেমন: Sentry) পাঠাতে পারেন
    console.error('Application Error:', error)
  }, [error])

  return (
    <main
      role="main"
      className="flex min-h-[70vh] items-center justify-center p-5"
    >
      <Result
        status="500"
        title={
          <h1 className="text-2xl font-bold text-[#1a2a6c]">
            Something went wrong!
          </h1>
        }
        subTitle={
          <div className="max-w-md mx-auto">
            <p className="text-gray-500">
              We apologize for the inconvenience. An unexpected error occurred
              in the system. Our team has been notified.
            </p>
          </div>
        }
        extra={[
          <Button
            key="home"
            type="primary"
            size="large"
            onClick={() => router.push('/')}
            className="!bg-[#1a2a6c] !border-none"
          >
            Back to Home
          </Button>,
          <Button
            key="retry"
            size="large"
            onClick={() => reset()}
            className="hover:!text-[#1a2a6c] hover:!border-[#1a2a6c]"
          >
            Try Again
          </Button>,
        ]}
      />
    </main>
  )
}

export default ErrorPage
