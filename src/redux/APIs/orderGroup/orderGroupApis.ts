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
  }),
})

export const { useGetOrderAllGroupQuery } = orderGroupApi
