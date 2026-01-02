// @/redux/features/wishlist/index.ts
import { IProduct } from '@/types/type.product'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface WishlistState {
  wishlistItems: IProduct[]
}

const initialState: WishlistState = {
  wishlistItems: [],
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setWishlistItems: (state, action: PayloadAction<IProduct[]>) => {
      state.wishlistItems = action.payload
    },
    toggleWishlist: (state, action: PayloadAction<IProduct>) => {
      const existingIndex = state.wishlistItems.findIndex(
        (item) => item.id === action.payload.id
      )
      if (existingIndex !== -1) {
        state.wishlistItems.splice(existingIndex, 1)
      } else {
        state.wishlistItems.push(action.payload)
      }
    },
    // ✅ NEW: Remove from wishlist action
    removeFromWishlist: (state, action: PayloadAction<IProduct>) => {
      const existingIndex = state.wishlistItems.findIndex(
        (item) => item.id === action.payload.id
      )
      if (existingIndex !== -1) {
        state.wishlistItems.splice(existingIndex, 1)
      }
    },
    clearWishlist: (state) => {
      state.wishlistItems = []
    },
  },
})

export const {
  setWishlistItems,
  toggleWishlist,
  removeFromWishlist, // ✅ EXPORTED
  clearWishlist,
} = wishlistSlice.actions

export default wishlistSlice.reducer
