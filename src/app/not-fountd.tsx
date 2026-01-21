'use client'

import { HomeOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import { Button, Result } from 'antd'
import { useRouter } from 'next/navigation'

const NotFound = () => {
  const router = useRouter()

  return (
    <main
      role="main"
      className="flex min-h-[80vh] items-center justify-center p-5 bg-white"
    >
      <Result
        status="404"
        title={<h1 className="text-4xl font-extrabold text-[#1a2a6c]">404</h1>}
        subTitle={
          <div className="max-w-md mx-auto space-y-2">
            <h2 className="text-xl font-semibold text-gray-800">
              Oops! Page Not Found
            </h2>
            <p className="text-gray-500">
              The page you are looking for might have been removed, had its name
              changed, or is temporarily unavailable.
            </p>
          </div>
        }
        extra={[
          <Button
            key="home"
            type="primary"
            icon={<HomeOutlined />}
            size="large"
            onClick={() => router.push('/')}
            className="!bg-[#1a2a6c] !border-none h-12 px-8 font-semibold shadow-md hover:scale-105 transition-transform"
          >
            Back to Home
          </Button>,
          <Button
            key="shop"
            icon={<ShoppingCartOutlined />}
            size="large"
            onClick={() => router.push('/shop')}
            className="h-12 px-8 font-semibold border-[#1a2a6c] text-[#1a2a6c] hover:!text-[#1a2a6c] hover:!border-[#1a2a6c] transition-all"
          >
            Continue Shopping
          </Button>,
        ]}
      />
    </main>
  )
}

export default NotFound
