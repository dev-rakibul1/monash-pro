import { TagTypes } from '@/redux/tags/tagTypes'
import { baseApi } from '../BaseAPIs'

const SELL_GROUP = '/sell-group'

export const orderGroupApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getOrderAllGroup: build.query({
      query: (arg: Record<string, any>) => ({
        url: `${SELL_GROUP}`, // using get-all-sells convention based on create-sell
        method: 'GET',
        params: arg,
      }),
      providesTags: [TagTypes.orderGroup],
    }),

    getSingleOrderGroups: build.query({
      query: (id: string) => ({
        url: `${SELL_GROUP}/get-order-group/${id}`,
        method: 'GET',
      }),
      providesTags: [TagTypes.orderGroup],
    }),

    getCustomerSelfOrders: build.query({
      query: (id: string) => ({
        url: `${SELL_GROUP}/get-customer-self-orders/${id}`,
        method: 'GET',
      }),
      providesTags: [TagTypes.orderGroup],
    }),
  }),
})

export const {
  useGetOrderAllGroupQuery,
  useGetSingleOrderGroupsQuery,
  useGetCustomerSelfOrdersQuery,
} = orderGroupApi
