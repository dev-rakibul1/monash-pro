'use client'

import EmptyCartBlock from '@/components/guard/EmptyCartBlock'
import { useAppSelector } from '@/redux/hooks'
import { useEffect, useState } from 'react'

interface CheckoutGuardProps {
  children: React.ReactNode
}

export default function CheckoutGuard({ children }: CheckoutGuardProps) {
  const [isMounted, setIsMounted] = useState(false)

  // 1. Get the real data from Redux
  const { products } = useAppSelector(state => state.cart)

  // 2. Wait for client to mount (Hydration fix)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  // 3. CHECK THE REAL "products" VARIABLE, NOT "cartItems"
  const isCartEmpty =
    !products || !Array.isArray(products) || products.length === 0

  if (isCartEmpty) {
    return <EmptyCartBlock />
  }

  return <>{children}</>
}
