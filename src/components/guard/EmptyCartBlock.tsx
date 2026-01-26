'use client'

import { ArrowRightOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const EmptyCartBlock = () => {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 bg-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="flex flex-col items-center text-center max-w-sm"
      >
        {/* 1. Eye-Catching Visual Icon with Gradient Blob */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-blue-100 rounded-full blur-xl opacity-70 animate-pulse" />
          <div className="relative w-20 h-20 bg-white rounded-2xl shadow-lg border border-slate-50 flex items-center justify-center">
            <ShoppingCartOutlined className="text-3xl text-blue-600" />
          </div>
          {/* Small decorative badge */}
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold border-4 border-white">
            0
          </div>
        </div>

        {/* 2. Simple, Direct Text */}
        <h2 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">
          Your bag is empty
        </h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          The checkout is reserved for products.
          <br className="hidden sm:block" />
          Add your favorites to see them here.
        </p>

        <div className="flex items-center justify-center space-x-1.5">
          {/* 3. Single High-Contrast Action Button */}
          <Button onClick={() => router.push('/products')} className="">
            Start Shopping
            <ArrowRightOutlined className="text-xs group-hover:translate-x-1 transition-transform" />
          </Button>

          {/* Secondary subtle link */}
          <Button onClick={() => router.back()}>Go Back</Button>
        </div>
      </motion.div>
    </div>
  )
}

export default EmptyCartBlock
