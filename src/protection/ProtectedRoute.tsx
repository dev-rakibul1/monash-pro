'use client'

import { useAppSelector } from '@/redux/hooks'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

interface ProtectedRouteProps {
  children: React.ReactNode
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { profile } = useAppSelector((state) => state.user)
  const router = useRouter()

  useEffect(() => {
    // যদি ইউজার লগইন না করা থাকে
    if (!profile?.id) {
      router.replace('/unauthorized') // অথবা '/login'
    }
  }, [profile, router])

  // যদি লোড হচ্ছে বা প্রোফাইল না আসে, তখন কিছুক্ষণ spinner দেখাও
  if (!profile) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <p className='text-gray-600 text-lg'>Loading...</p>
      </div>
    )
  }

  // যদি লগইন করা থাকে, তাহলে children দেখাও
  return <>{children}</>
}

export default ProtectedRoute
