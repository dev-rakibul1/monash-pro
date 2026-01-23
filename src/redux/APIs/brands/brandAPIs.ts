import { TagTypes } from '@/redux/tags/tagTypes'
import { IMeta } from '@/types/base'
import { IBrandResponse } from '@/types/type.brand'
import { baseApi } from '../BaseAPIs'

const BRAND_URL = '/brand'

export const brandApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getAllBrand: build.query({
      query: (arg: Record<string, any>) => ({
        url: `${BRAND_URL}/`,
        method: 'GET',
        params: arg,
      }),

      // 1. We remove the type definition for the 2nd arg (meta) to let TS infer it correctly.
      // 2. We assume the incoming 'response' contains both the data and your custom meta.
      transformResponse: (
        response: { data: IBrandResponse[]; meta: IMeta },
        meta,
        arg,
      ) => {
        return {
          brands: response.data, // Extract data from the body
          meta: response.meta, // Extract meta from the body
        }
      },

      providesTags: [TagTypes.brands],
    }),
  }),
  overrideExisting: false,
})

export const { useGetAllBrandQuery } = brandApi
