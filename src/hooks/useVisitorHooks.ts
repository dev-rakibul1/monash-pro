// hooks/useCart.ts
import { useEffect, useState } from 'react'

export const useCart = () => {
  const [cartItems, setCartItems] = useState<string[]>([])

  // Check if user is logged in (আপনার logic এখানে বসাবেন)
  const isUserLoggedIn = (): boolean => {
    // Example: check auth token, context, etc.
    return false
  }

  // Load cart from backend or initialize empty
  const loadCart = async (): Promise<string[]> => {
    try {
      // আপনি backend থেকে cart data fetch করতে পারেন
      // অথবা initially empty array রাখতে পারেন
      return []
    } catch (error) {
      console.error('Error loading cart:', error)
      return []
    }
  }

  useEffect(() => {
    const initializeCart = async () => {
      const savedCart = await loadCart()
      setCartItems(savedCart)
    }
    initializeCart()
  }, [])

  const addToCart = (productId: string): string[] => {
    const updatedCart = [...cartItems, productId]
    setCartItems(updatedCart)
    return updatedCart
  }

  return {
    cartItems,
    addToCart,
    isUserLoggedIn: isUserLoggedIn(),
  }
}
