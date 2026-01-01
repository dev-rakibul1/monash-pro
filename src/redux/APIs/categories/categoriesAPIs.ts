import { TagTypes } from '@/redux/tags/tagTypes'
import { baseApi } from '../BaseAPIs'

const CATEGORY_URL = '/category'

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    addANewCategory: build.mutation({
      query: (data) => ({
        url: `${CATEGORY_URL}/create-category/`,
        method: 'POST',
        data: data,
      }),
      invalidatesTags: [TagTypes.categories],
    }),

    // Get all categories
    getAllCategory: build.query({
      query: (level?: number) => ({
        url: `${CATEGORY_URL}/`,
        method: 'GET',
        params: level ? { level } : {},
      }),

      providesTags: [TagTypes.categories],
    }),

    // Delete api category
    deleteCategory: build.mutation({
      query: (id: string) => ({
        url: `${CATEGORY_URL}/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: [TagTypes.categories],
    }),

    // category Update api
    updateCategory: build.mutation({
      query: (data) => ({
        url: `${CATEGORY_URL}/${data?.id}/`,
        method: 'PATCH',
        data: data.body,
      }),
      invalidatesTags: [TagTypes.categories],
    }),

    // get single category api
    getSingleCategory: build.query({
      query: (id: string) => ({
        url: `${CATEGORY_URL}/${id}`,
        method: 'GET',
      }),
      providesTags: [TagTypes.categories],
    }),

    // get single category by slug api
    getSingleCategoryBySlug: build.query({
      query: (slug: string) => ({
        url: `${CATEGORY_URL}/slug/${slug}`,
        method: 'GET',
      }),
      providesTags: [TagTypes.categories],
    }),
  }),
})

export const {
  useAddANewCategoryMutation,
  useGetAllCategoryQuery,
  useGetSingleCategoryQuery,
  useDeleteCategoryMutation,
  useUpdateCategoryMutation,
  useGetSingleCategoryBySlugQuery,
} = categoryApi
