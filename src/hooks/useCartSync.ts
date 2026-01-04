// hooks/useCartSync.ts
import { useGetVisitorIdQuery } from '@/redux/APIs/visitor/visitorAPIs'
import { setCart } from '@/redux/features/cart'
import { setWishlistItems } from '@/redux/features/wishlist'
import { useAppDispatch } from '@/redux/hooks'
import { IProduct } from '@/types/type.product'
import { useEffect } from 'react'

export const useCartSync = () => {
  const dispatch = useAppDispatch()
  const { data, isLoading } = useGetVisitorIdQuery({
    pollingInterval: 3000,
  })

  // console.log('from sync data in cart', data)

  const visitorData = data?.data

  useEffect(() => {
    if (!visitorData || isLoading) return

    // ... আপনার existing sync logic
    const cartProducts: IProduct[] = (visitorData.cart || []).map(
      (item: IProduct) => ({
        ...item,
        quantity: item.quantity || 1,
      })
    )

    const cartTotal = cartProducts.reduce((sum: number, product: IProduct) => {
      return sum + (product.sellingPrice || 0) * (product.quantity || 0)
    }, 0)

    dispatch(
      setCart({
        products: cartProducts,
        totalAmount: cartTotal,
      })
    )

    const wishlistProducts: IProduct[] = (visitorData.wishlist || []).map(
      (item: IProduct) => ({
        ...item,
        quantity: 1,
      })
    )

    dispatch(setWishlistItems(wishlistProducts))
  }, [data, isLoading, dispatch, visitorData])
}

// Hook ব্যবহার করার জন্য wrapper component
export const CartSyncComponent = () => {
  useCartSync()
  return null
}
