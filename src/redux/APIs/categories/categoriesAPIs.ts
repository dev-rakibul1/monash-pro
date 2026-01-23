import { TagTypes } from '@/redux/tags/tagTypes'
import { ICategoryQuery } from '@/types/base'
import { baseApi } from '../BaseAPIs'

const CATEGORY_URL = '/category'

export const categoryApi = baseApi.injectEndpoints({
  endpoints: build => ({
    addANewCategory: build.mutation({
      query: data => ({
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
      query: data => ({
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

    // redux/api/categoryApi.ts

    getSingleCategoryBySlug: build.query({
      // 1. আর্গুমেন্ট হিসেবে এখন পুরো অবজেক্ট নেব
      query: (arg: ICategoryQuery) => {
        const { slug, ...params } = arg // slug আলাদা করলাম, বাকি সব params এ যাবে

        return {
          url: `${CATEGORY_URL}/slug/${slug}`, // আপনার ব্যাকএন্ড রাউট অনুযায়ী
          method: 'GET',
          params: params, // searchTerm, page, limit অটোমেটিক কুয়েরি স্ট্রিং হয়ে যাবে
        }
      },
      // ক্যাশ ম্যানেজমেন্টের জন্য ট্যাগ
      providesTags: [TagTypes.categories],
    }),

    // getSingleCategoryBySlug: build.query({
    //   query: (slug: string) => ({
    //     url: `${CATEGORY_URL}/slug/${slug}`,
    //     method: 'GET',
    //   }),
    //   providesTags: [TagTypes.categories],
    // }),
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
