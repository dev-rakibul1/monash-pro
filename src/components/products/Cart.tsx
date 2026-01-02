'use client'

import { useCartSync } from '@/hooks/useCartSync'
import { useSetVisitorCartMutation } from '@/redux/APIs/visitor/visitorAPIs'
import { addToCart, removeOneFromCart } from '@/redux/features/cart'
import { toggleWishlist } from '@/redux/features/wishlist'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { IProduct } from '@/types/type.product'
import { Heart, Minus, Plus, ShoppingCart, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

type IProps = {
  product: IProduct
}

const ProductCard = ({ product }: IProps) => {
  //console.log(product)

  const [isHovered, setIsHovered] = useState<boolean>(false)
  const [cartLoading, setCartLoading] = useState<boolean>(false)
  const [wishlistLoading, setWishlistLoading] = useState<boolean>(false)
  const router = useRouter()

  console.log(isHovered)

  // add to cart and wishlist async
  useCartSync()

  const mainImage = product?.images?.[0] || '/placeholder-image.jpg'
  const discountPercentage = product?.discount || 0
  const rating = product?.rating || 0
  const stock = product?.stock || 0
  const sellingPrice = product?.sellingPrice || 0

  const hasDiscount = discountPercentage > 0
  const calculatedDiscountPrice = hasDiscount
    ? sellingPrice * (1 - discountPercentage / 100)
    : sellingPrice

  const { products } = useAppSelector((state) => state.cart)
  const { wishlistItems } = useAppSelector((state) => state.wishlist)
  const dispatch = useAppDispatch()

  const isWishlisted = wishlistItems.some((item) => item.id === product.id)
  const cartItem = products.find((item) => item.id === product.id)
  const cartQuantity = cartItem?.quantity || 0
  const isInCart = cartQuantity > 0

  // SAME API - DIFFERENT STATUS ONLY!
  const [setVisitorCart] = useSetVisitorCartMutation()

  const cartTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // ✅ CART SYNC - status: "cart"
  const syncCartToServer = useCallback(async (): Promise<void> => {
    try {
      const payload = {
        items: products.map((item: IProduct) => ({
          productId: item.id!,
          quantity: item.quantity || 1,
        })),
        totalAmount: products.reduce((total: number, item: IProduct) => {
          const price = item.sellingPrice || 0
          const quantity = item.quantity || 0
          return total + price * quantity
        }, 0),
        totalItems: products.reduce(
          (total: number, item: IProduct) => total + (item.quantity || 1),
          0
        ),
        status: 'cart', // ✅ Cart status
      }
      await setVisitorCart(payload).unwrap()
      // //console.log('✅ Cart API called with status: cart')
    } catch (err) {
      console.error('Cart sync failed:', err)
    }
  }, [products, setVisitorCart])

  // ✅ WISHLIST SYNC - status: "wishlist" (SAME API!)
  const syncWishlistToServer = useCallback(async (): Promise<void> => {
    try {
      const payload = {
        items: wishlistItems.map((item: IProduct) => ({
          productId: item.id!,
          quantity: 1,
        })),
        totalAmount: 0,
        totalItems: 0,
        status: 'wishlist',
      }
      await setVisitorCart(payload).unwrap()
      // //console.log('✅ Wishlist API called with status: wishlist')
    } catch (err) {
      console.error('Wishlist sync failed:', err)
    }
  }, [wishlistItems, setVisitorCart])

  // ✅ CART DEBOUNCE
  useEffect(() => {
    if (cartTimeoutRef.current) {
      clearTimeout(cartTimeoutRef.current)
    }

    cartTimeoutRef.current = setTimeout(() => {
      syncCartToServer()
    }, 1000)

    return () => {
      if (cartTimeoutRef.current) {
        clearTimeout(cartTimeoutRef.current)
      }
    }
  }, [products, syncCartToServer])

  // ✅ PERFECT WISHLIST TOGGLE
  const handleWishlistToggle = async (): Promise<void> => {
    if (wishlistLoading) return

    setWishlistLoading(true)
    try {
      // 1. Update Redux FIRST (instant UI)
      dispatch(toggleWishlist(product))

      // 2. Send API with "wishlist" status
      await syncWishlistToServer()
    } catch (error) {
      console.error('Wishlist toggle failed:', error)
      // Revert on error
      dispatch(toggleWishlist(product))
    } finally {
      setWishlistLoading(false)
    }
  }

  const handleAddToCart = async (): Promise<void> => {
    if (stock === 0 || cartLoading) return
    setCartLoading(true)
    try {
      dispatch(addToCart(product))
      await syncCartToServer()
    } catch (err) {
      console.error('Error adding to cart:', err)
    } finally {
      setCartLoading(false)
    }
  }

  const handleIncrement = (): void => {
    if (stock === 0 || cartQuantity >= stock || cartLoading) return
    setCartLoading(true)
    dispatch(addToCart(product))
  }

  const handleDecrement = (): void => {
    if (cartQuantity === 0 || cartLoading) return
    setCartLoading(true)
    dispatch(removeOneFromCart(product))
  }

  const handleBuyNow = async (): Promise<void> => {
    if (stock === 0) return
    try {
      if (!isInCart) {
        setCartLoading(true)
        dispatch(addToCart(product))
        await syncCartToServer()
      }
      router.push('/checkout')
    } catch (err) {
      console.error('Error in buy now:', err)
    } finally {
      setCartLoading(false)
    }
  }

  // ✅ YOUR EXACT ORIGINAL OUT OF STOCK CARD
  if (stock === 0) {
    return (
      <div className='bg-white rounded-sm border border-gray-200 overflow-hidden opacity-70'>
        <div className='relative aspect-square bg-gray-100'>
          <Image
            src={mainImage}
            alt={product?.name || 'Product image'}
            fill
            style={{ objectFit: 'cover' }}
            className='opacity-60'
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          />
          <div className='absolute inset-0 bg-black/40 flex items-center justify-center'>
            <div className='bg-white p-2 rounded-sm font-medium text-gray-900'>
              Out of Stock
            </div>
          </div>
          <div className='absolute top-2 left-2 flex flex-col gap-1'>
            {hasDiscount && (
              <div className='bg-red-500 text-white px-2 py-1 rounded-sm text-xs font-medium'>
                -{discountPercentage}%
              </div>
            )}
            {product.isNew && !hasDiscount && (
              <div className='bg-green-500 text-white px-2 py-1 rounded-sm text-xs font-medium'>
                NEW
              </div>
            )}
          </div>
          <button
            onClick={handleWishlistToggle}
            disabled={wishlistLoading}
            className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
              isWishlisted
                ? 'bg-red-500 text-white'
                : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
            } ${wishlistLoading ? 'opacity-50' : ''}`}
            aria-label={
              isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
            }
          >
            <Heart
              size={18}
              fill={isWishlisted ? 'currentColor' : 'none'}
              className={wishlistLoading ? 'animate-pulse' : ''}
            />
          </button>
        </div>
        <div className='p-4'>
          <div className='mb-3'>
            <h3 className='font-medium text-gray-900 line-clamp-2 mb-1'>
              {product?.name || 'Unnamed Product'}
            </h3>
            <p className='text-sm text-gray-500 mb-2'>
              {product.brand || 'Unknown Brand'}
            </p>
            <div className='flex items-center gap-1 mb-2'>
              <div className='flex items-center gap-0.5'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={12}
                    fill={star <= rating ? '#FFD700' : 'none'}
                    color={star <= rating ? '#FFD700' : '#D1D5DB'}
                  />
                ))}
              </div>
              <span className='text-xs text-gray-600'>
                ({rating.toFixed(1)})
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-lg font-semibold text-gray-900'>
                ${calculatedDiscountPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <del className='text-sm text-gray-400'>
                  ${sellingPrice.toFixed(2)}
                </del>
              )}
            </div>
          </div>
          <button
            disabled
            className='w-full p-2 rounded-sm font-medium bg-gray-200 text-gray-500 cursor-not-allowed'
          >
            Out of Stock
          </button>
        </div>
      </div>
    )
  }

  // ✅ YOUR EXACT ORIGINAL NORMAL CARD
  return (
    <div
      className='bg-white rounded-sm border border-gray-200 overflow-hidden hover:shadow-sm transition-shadow duration-300'
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className='relative aspect-square bg-gray-100'>
        <Image
          src={mainImage}
          alt={product?.name || 'Product image'}
          fill
          style={{ objectFit: 'cover' }}
          className='transition-transform duration-300 hover:scale-105'
          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
        />
        <button
          onClick={handleWishlistToggle}
          disabled={wishlistLoading}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            isWishlisted
              ? 'bg-red-500 text-white'
              : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
          } ${wishlistLoading ? 'opacity-50' : ''}`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={18}
            fill={isWishlisted ? 'currentColor' : 'none'}
            className={wishlistLoading ? 'animate-pulse' : ''}
          />
        </button>
        <div className='absolute top-2 left-2 flex flex-col gap-1'>
          {hasDiscount && (
            <div className='bg-red-500 text-white px-2 py-1 rounded-sm text-xs font-medium'>
              -{discountPercentage}%
            </div>
          )}
          {product.isNew && !hasDiscount && (
            <div className='bg-green-500 text-white px-2 py-1 rounded-sm text-xs font-medium'>
              NEW
            </div>
          )}
        </div>
        {stock > 0 && stock < 10 && (
          <div className='absolute bottom-2 left-2 right-2'>
            <div className='bg-black/80 text-white text-xs px-2 py-1 rounded-sm text-center'>
              Only {stock} left
            </div>
          </div>
        )}
      </div>
      <div className='p-4'>
        <Link href={`/products/details/${product?.slug}`} passHref>
          <div className='mb-3 cursor-pointer'>
            <h3 className='font-medium text-gray-900 line-clamp-2 mb-1 hover:text-blue-600 transition-colors'>
              {product?.name || 'Unnamed Product'}
            </h3>
            <p className='text-sm text-gray-500 mb-2'>
              {product.brand || 'Unknown Brand'}
            </p>
            <div className='flex items-center gap-1 mb-2'>
              <div className='flex items-center gap-0.5'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={12}
                    fill={star <= rating ? '#FFD700' : 'none'}
                    color={star <= rating ? '#FFD700' : '#D1D5DB'}
                  />
                ))}
              </div>
              <span className='text-xs text-gray-600'>
                ({rating.toFixed(1)})
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-lg font-semibold text-gray-900'>
                ${calculatedDiscountPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <del className='text-sm text-gray-400'>
                  ${sellingPrice.toFixed(2)}
                </del>
              )}
            </div>
          </div>
        </Link>
        <div className=''>
          {isInCart ? (
            <div className='flex w-full items-center bg-gray-50 rounded-sm overflow-hidden border border-gray-200'>
              <button
                onClick={handleDecrement}
                disabled={cartLoading || cartQuantity === 0}
                className={`w-8 h-8 flex items-center justify-center transition-colors flex-1 p-2 ${
                  cartQuantity === 0 || cartLoading
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white hover:bg-gray-100 text-gray-700'
                }`}
                aria-label='Decrease quantity'
              >
                <Minus size={16} />
              </button>
              <span className='w-10 flex-1 p-2 text-center font-medium text-gray-900 border-x border-gray-200'>
                {cartQuantity}
              </span>
              <button
                onClick={handleIncrement}
                disabled={cartQuantity >= stock || cartLoading}
                className={`w-8 h-8 flex items-center justify-center transition-colors flex-1 p-2 ${
                  cartQuantity >= stock || cartLoading
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white hover:bg-gray-100 text-gray-700'
                }`}
                aria-label='Increase quantity'
              >
                <Plus size={16} />
              </button>
            </div>
          ) : (
            <div className='flex'>
              <button
                onClick={handleAddToCart}
                disabled={cartLoading}
                className={`flex-1 p-2 flex items-center justify-center gap-1 rounded-l-sm font-medium transition-colors bg-blue-500 text-white hover:bg-blue-600 ${
                  cartLoading ? 'opacity-50' : ''
                }`}
                aria-label='Add to cart'
              >
                <Plus size={16} />
                <span className='text-sm'>{cartLoading ? '...' : 'Cart'}</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={cartLoading}
                className={`flex-1 p-2 flex items-center justify-center gap-1 rounded-r-sm font-medium transition-colors bg-green-500 text-white hover:bg-green-600 border-l border-white/20 ${
                  cartLoading ? 'opacity-50' : ''
                }`}
                aria-label='Buy'
              >
                <ShoppingCart size={16} />
                <span className='text-sm'>Buy</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
