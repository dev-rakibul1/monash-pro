import { TagTypes } from '@/redux/tags/tagTypes'
import { baseApi } from '../BaseAPIs'

const ORDER_URL = '/sell'

export const orderApis = baseApi.injectEndpoints({
  endpoints: build => ({
    PlaceOrder: build.mutation({
      query: payload => ({
        url: `${ORDER_URL}/create-sell`,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: [TagTypes.order],
    }),

    getOrderGroup: build.query({
      query: (id: string) => {
        // console.log('Fetching order group for ID:', id)
        // console.log('Final URL:', `/sell-group/${id}`)

        return {
          url: `/sell-group/get-order-group/${id}`,
          method: 'GET',
        }
      },
      providesTags: [TagTypes.order],
    }),

    getAllOrders: build.query({
      query: (arg: Record<string, any>) => ({
        url: `${ORDER_URL}/get-all-sells`, // using get-all-sells convention based on create-sell
        method: 'GET',
        params: arg,
      }),
      providesTags: [TagTypes.order],
    }),

    // getOrderGroup: build.query({
    //   query: (id: string) => ({
    //     url: `/sell-group/${id}`,
    //     method: 'GET',
    //   }),
    //   providesTags: [TagTypes.order],
    // }),
  }),
  overrideExisting: false,
})

export const { usePlaceOrderMutation, useGetOrderGroupQuery, useGetAllOrdersQuery } = orderApis
