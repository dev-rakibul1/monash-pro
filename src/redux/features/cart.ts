import { IProduct } from '@/types/type.product'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
// import { useGetVisitorIdQuery } from '../APIs/visitor/visitorAPIs'

// const { data } = useGetVisitorIdQuery({ pollingInterval: 30000 })
// //console.log('From add to cart data+++++++', data)

interface CartState {
  products: IProduct[]
  totalAmount: number
}

const initialState: CartState = {
  products: [],
  totalAmount: 0,
}

// Helper function to calculate total amount
const calculateTotalAmount = (products: IProduct[]): number => {
  return products.reduce((total, product) => {
    const price = product.sellingPrice || 0
    const quantity = product.quantity || 0
    return total + price * quantity
  }, 0)
}

// Create the cart slice
const cart = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add to cart
    addToCart: (state, action: PayloadAction<IProduct>) => {
      const existing = state.products.find(
        (pro) => pro.id === action.payload.id
      )

      if (existing) {
        existing.quantity = (existing.quantity || 0) + 1
      } else {
        state.products.push({
          ...action.payload,
          quantity: 1,
        })
      }

      // Recalculate total amount
      state.totalAmount = calculateTotalAmount(state.products)
    },

    // Remove one from cart
    removeOneFromCart: (state, action: PayloadAction<IProduct>) => {
      const existingIndex = state.products.findIndex(
        (pro) => pro.id === action.payload.id
      )

      if (existingIndex !== -1) {
        const existing = state.products[existingIndex]

        if (existing.quantity && existing.quantity > 1) {
          existing.quantity = existing.quantity - 1
        } else {
          // Remove the product completely
          state.products.splice(existingIndex, 1)
        }

        // Recalculate total amount
        state.totalAmount = calculateTotalAmount(state.products)
      }
    },

    // Delete from cart
    deleteFromCart: (state, action: PayloadAction<IProduct>) => {
      state.products = state.products.filter(
        (pro) => pro.id !== action.payload.id
      )

      // Recalculate total amount
      state.totalAmount = calculateTotalAmount(state.products)
    },

    // Clear entire cart
    clearCart: (state) => {
      state.products = []
      state.totalAmount = 0
    },

    // Set cart from server data (optional)
    setCart: (
      state,
      action: PayloadAction<{ products: IProduct[]; totalAmount: number }>
    ) => {
      state.products = action.payload.products
      state.totalAmount = action.payload.totalAmount
    },
  },
})

// Export the actions and reducer
export const {
  addToCart,
  deleteFromCart,
  removeOneFromCart,
  clearCart,
  setCart,
} = cart.actions
export default cart.reducer

// import { IProduct } from '@/types/Common'
// import { createSlice, PayloadAction } from '@reduxjs/toolkit'

// interface CartState {
//   products: IProduct[]
//   totalAmount: number
// }

// const initialState: CartState = {
//   products: [],
//   totalAmount: 0,
// }

// // Create the cart slice
// const cart = createSlice({
//   name: 'Cart',
//   initialState,
//   reducers: {
//     // add to cart
//     addToCart: (state, action: PayloadAction<IProduct>) => {
//       const existing = state.products.find(
//         (pro) => pro.id === action.payload.id
//       )

//       if (existing) {
//         existing.quantity = existing.quantity! + 1
//       } else {
//         state.products.push({ ...action.payload, quantity: 1 })
//       }

//       state.totalAmount += action.payload.sellingPrice
//     },
//     // add to cart
//     removeOneFromCart: (state, action: PayloadAction<IProduct>) => {
//       const existing = state.products.find(
//         (pro) => pro.id === action.payload.id
//       )

//       if (existing && existing.quantity! > 1) {
//         existing.quantity = existing.quantity! - 1
//       } else {
//         state.products = state.products.filter(
//           (pro) => pro.id !== action.payload.id
//         )
//       }

//       state.totalAmount -= action.payload.sellingPrice
//     },

//     // delete from cart
//     deleteFromCart: (state, action: PayloadAction<IProduct>) => {
//       state.products = state.products.filter(
//         (pro) => pro.id !== action.payload.id
//       )

//       state.totalAmount -=
//         action.payload.sellingPrice * action.payload.quantity!
//     },
//   },
// })

// // Export the actions and reducer
// export const { addToCart, deleteFromCart, removeOneFromCart } = cart.actions
// export default cart.reducer
