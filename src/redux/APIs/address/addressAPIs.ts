import { TagTypes } from '@/redux/tags/tagTypes'
import { CreateAddressPayload } from '@/types/Common'
import { baseApi } from '../BaseAPIs'

const ADDRESS_URL = '/address'

export const addressApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // 🏠 Create Address
    createAddress: build.mutation<any, CreateAddressPayload>({
      query: (payload) => ({
        url: `${ADDRESS_URL}/create-address`,
        method: 'POST',
        body: payload,
        credentials: 'include', // কুকি সেন্ড করবে
      }),
      invalidatesTags: [TagTypes.address],
    }),

    // get single category api
    // getSingleCategory: build.query({
    //   query: (id: string) => ({
    //     url: `${CATEGORY_URL}/${id}`,
    //     method: 'GET',
    //   }),
    //   providesTags: [TagTypes.categories],
    // }),

    getAllAddresses: build.query({
      query: (id: string) => ({
        url: `${ADDRESS_URL}/${id}`,
        method: 'GET',
      }),

      providesTags: [TagTypes.address],
    }),

    // getAllAddresses: build.query<NewAddressFormValues[], { id: string }>({
    //   query: ({ id }) => ({
    //     url: `${ADDRESS_URL}/${id}`,
    //     method: 'GET',
    //     credentials: 'include',
    //   }),
    //   providesTags: [TagTypes.address],
    // }),
  }),
  overrideExisting: false,
})

export const { useCreateAddressMutation, useGetAllAddressesQuery } = addressApi

// // src/redux/APIs/address/addressApi.ts
// import { TagTypes } from '@/redux/tags/tagTypes'
// import { CreateAddressPayload, NewAddressFormValues } from '@/types/Common'
// import { baseApi } from '../BaseAPIs'

// const ADDRESS_URL = '/address'

// // ⚙️ Inject Address Endpoints
// export const addressApi = baseApi.injectEndpoints({
//   endpoints: (build) => ({
//     // 🏠 Create Address
//     createAddress: build.mutation<NewAddressFormValues, NewAddressFormValues>({
//       query: (payload) => {
//         return {
//           url: `${ADDRESS_URL}/create-address`,
//           method: 'POST',
//           body: payload,
//           // credentials: 'include',
//         }
//       },
//       invalidatesTags: [TagTypes.address],
//     }),

//     // 📦 Get All Addresses
//     getAllAddresses: build.query<NewAddressFormValues[], void>({
//       query: () => ({
//         url: `${ADDRESS_URL}/`,
//         method: 'GET',
//       }),
//       providesTags: [TagTypes.address],
//     }),
//   }),

//   overrideExisting: false,
// })

// // ✅ Export hooks
// export const { useCreateAddressMutation, useGetAllAddressesQuery } = addressApi
