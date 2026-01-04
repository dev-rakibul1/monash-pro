import { useSetVisitorCartMutation } from '@/redux/APIs/visitor/visitorAPIs'
import { addToCart, removeOneFromCart } from '@/redux/features/cart'
import { toggleWishlist } from '@/redux/features/wishlist'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { IProduct } from '@/types/type.product'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

export const useProductLogic = (product: IProduct) => {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { products } = useAppSelector(state => state.cart)
  const { wishlistItems } = useAppSelector(state => state.wishlist)
  const [setVisitorCart] = useSetVisitorCartMutation()
  const cartTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // সার্ভারে ডেটা পাঠানোর কমন ফাংশন
  const syncData = useCallback(
    async (type: 'cart' | 'wishlist') => {
      try {
        const items = type === 'cart' ? products : wishlistItems
        const payload = {
          items: items.map(item => ({
            productId: item.id!,
            quantity: item.quantity || 1,
          })),
          status: type,
          // অন্যান্য প্রয়োজনীয় ফিল্ড...
        }
        await setVisitorCart(payload).unwrap()
      } catch (err) {
        console.error(`${type} sync failed`, err)
      }
    },
    [products, wishlistItems, setVisitorCart]
  )

  // Cart এর জন্য Debounce logic
  useEffect(() => {
    if (cartTimeoutRef.current) clearTimeout(cartTimeoutRef.current)
    cartTimeoutRef.current = setTimeout(() => syncData('cart'), 1000)
    return () => clearTimeout(cartTimeoutRef.current!)
  }, [products, syncData])

  const handleWishlist = async () => {
    dispatch(toggleWishlist(product))
    await syncData('wishlist')
  }

  const handleBuyNow = async (isInCart: boolean) => {
    if (product.stock === 0) return
    if (!isInCart) {
      dispatch(addToCart(product))
      await syncData('cart')
    }
    router.push('/checkout')
  }

  return {
    handleWishlist,
    handleBuyNow,
    addToCart: () => dispatch(addToCart(product)),
    removeFromCart: () => dispatch(removeOneFromCart(product)),
    loading,
    products,
    wishlistItems,
  }
}
