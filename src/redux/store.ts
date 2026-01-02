// store.ts
import { configureStore } from '@reduxjs/toolkit'
import { baseApi } from './APIs/BaseAPIs'
import cartReducer from './features/cart'
import userReducer from './features/user' // Add user reducer
import wishlistReducer from './features/wishlist'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
    wishlist: wishlistReducer,
    // [apiBase.reducerPath]: apiBase.reducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(baseApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
