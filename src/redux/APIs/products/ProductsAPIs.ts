// redux/APIs/products/ProductsAPIs.ts
import { TagTypes } from '@/redux/tags/tagTypes'
import { baseApi } from '../BaseAPIs'

const PRODUCT_URL = '/product'

export interface Product {
  id: number
  name: string
  price: number
  // তোমার অন্য ফিল্ড
}

interface CursorResponse {
  data: Product[]
  meta: {
    hasMore: boolean
    nextCursor: string | null
  }
}

export const productApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getAllProduct: build.query({
      query: (arg: Record<string, unknown>) => ({
        url: `${PRODUCT_URL}/`,
        method: 'GET',
        params: arg,
      }),
      providesTags: [TagTypes.products],
    }),

    homeProductGroup: build.query({
      query: (arg: Record<string, unknown>) => ({
        url: `${PRODUCT_URL}/design`,
        method: 'GET',
        params: arg,
      }),
      providesTags: [TagTypes.products],
    }),

    getSingleProduct: build.query({
      query: (id: string) => ({
        url: `${PRODUCT_URL}/${id}`,
        method: 'GET',
      }),
      providesTags: [TagTypes.products],
    }),

    getRendomCatagoryProduct: build.query({
      query: (id: string) => ({
        url: `${PRODUCT_URL}/category-porducts/${id}`, //  for slider
        method: 'GET',
      }),
      providesTags: [TagTypes.products],
    }),

    // এটাই মূল কার্সার প্যাজিনেশন — এখন ১০০% কাজ করবে
    getProductsCursor: build.query<
      CursorResponse,
      { take?: number; cursor?: string }
    >({
      query: ({ take = 12, cursor }) => ({
        url: `${PRODUCT_URL}/cursor-base-get`,
        params: { take, cursor },
      }),

      // এই ৩টা লাইনই জাদু — এগুলো না থাকলে কখনোই ইনফিনিট স্ক্রল কাজ করবে না
      serializeQueryArgs: ({ endpointName }) => endpointName,

      // সবচেয়ে গুরুত্বপূর্ণ: ডাটা যোগ করা
      merge: (currentCache, newItems) => {
        currentCache.data = [...currentCache.data, ...newItems.data]
        currentCache.meta = newItems.meta
      },

      // প্রথমবার শুধু ডাটা রিপ্লেস, পরে append
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.cursor !== previousArg?.cursor
      },

      providesTags: [TagTypes.products],
    }),
  }),
  overrideExisting: true, // যদি আগে inject করা থাকে
})

export const {
  useGetAllProductQuery,
  useGetSingleProductQuery,
  useGetRendomCatagoryProductQuery,
  useGetProductsCursorQuery,
  useLazyGetProductsCursorQuery,
  useHomeProductGroupQuery,
} = productApi
