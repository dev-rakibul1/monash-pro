import { TagTypes } from '@/redux/tags/tagTypes'
import { baseApi } from '../BaseAPIs'

const VISITOR_URL = '/visitor'

// Define types for the cart items
interface CartItem {
  productId: string
  quantity: number
}

interface VisitorCartPayload {
  items: CartItem[]
}

export const visitorApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    setVisitorCart: build.mutation({
      query: (payload: VisitorCartPayload) => {
        //console.log('Cart data to send:', payload)

        return {
          url: `${VISITOR_URL}/set-visitor-cart`,
          method: 'POST',
          body: payload,
          // credentials: 'include',
        }
      },
      invalidatesTags: [TagTypes.visitor],
    }),

    getVisitorId: build.query({
      query: () => ({
        url: `${VISITOR_URL}/get-visitor-id`,
        method: 'GET',
      }),
      providesTags: [TagTypes.visitor],
    }),
  }),
  overrideExisting: false,
})

export const { useSetVisitorCartMutation, useGetVisitorIdQuery } = visitorApi
