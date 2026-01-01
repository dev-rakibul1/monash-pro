import { TagTypes } from '@/redux/tags/tagTypes'
import { baseApi } from '../BaseAPIs'

const SLIDER_API = '/slider'

export const sliderApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSlider: build.query({
      query: (active) => ({
        url: SLIDER_API,
        params:
          active !== undefined ? { isActive: active ? 'true' : 'false' } : {},
        method: 'GET',
      }),
      providesTags: [TagTypes.slider],
    }),
  }),
  overrideExisting: false,
})

export const { useGetSliderQuery } = sliderApi
