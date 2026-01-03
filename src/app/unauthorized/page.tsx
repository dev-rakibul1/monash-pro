'use client'

import {
  ArrowLeftOutlined,
  HomeOutlined,
  LockOutlined,
  LoginOutlined,
} from '@ant-design/icons'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const UnauthorizedPage = () => {
  const router = useRouter()

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#fcfcfc] px-6 selection:bg-blue-100">
      {/* Soft Ambient Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-100 rounded-full blur-[120px] opacity-60" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-md w-full bg-white border border-slate-100 p-10 md:p-14 rounded-sm shadow-[0_30px_80px_-20px_rgba(0,0,0,0.04)] text-center"
      >
        {/* Minimalist Identity */}
        <div className="flex justify-center mb-10">
          <div className="w-14 h-14 flex items-center justify-center border border-slate-100 rounded-sm bg-slate-50">
            <LockOutlined className="text-2xl text-slate-400" />
          </div>
        </div>

        {/* Typography Section */}
        <div className="space-y-4 mb-12">
          <h1 className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.6em]">
            Status Code 401
          </h1>
          <h2 className="text-slate-900 text-3xl font-black uppercase tracking-tight leading-none">
            Restricted Access
          </h2>
          <div className="h-[2px] w-8 bg-blue-500 mx-auto" />
          <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-[260px] mx-auto uppercase tracking-widest opacity-80">
            Authentication is required to access this digital environment.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => router.push('/login')}
            className="group relative w-full py-4 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-sm overflow-hidden transition-all active:scale-[0.98] shadow-lg shadow-slate-200"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <LoginOutlined /> Secure Login
            </span>
            <div className="absolute inset-0 bg-blue-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => router.back()}
              className="flex items-center justify-center gap-2 py-3 border border-slate-100 text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-slate-50 transition-all"
            >
              <ArrowLeftOutlined /> Back
            </button>
            <button
              onClick={() => router.push('/')}
              className="flex items-center justify-center gap-2 py-3 border border-slate-100 text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-slate-50 transition-all"
            >
              <HomeOutlined /> Dashboard
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-12 text-[8px] text-slate-300 font-bold uppercase tracking-[0.4em]">
          System Protocol — Monash Cloud v2.0
        </p>
      </motion.div>
    </div>
  )
}

export default UnauthorizedPage
