import { clearUserProfile } from '@/redux/features/user'
import { TagTypes } from '@/redux/tags/tagTypes'
import { baseApi } from '../BaseAPIs'

const CUSTOMER_URL = '/web-customer'

interface RegisterPayload {
  email: string
  password: string
}

interface LoginPayload {
  email: string
  password: string
}

export const customerApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    registerCustomer: build.mutation<void, RegisterPayload>({
      query: (payload) => ({
        url: `${CUSTOMER_URL}/create-web-customer`,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: [TagTypes.customer],
    }),

    loginCustomer: build.mutation<void, LoginPayload>({
      query: (payload) => {
        //console.log('from customer apis slice', payload)
        return {
          url: `${CUSTOMER_URL}/customer-login`,
          method: 'POST',
          body: payload,
          credentials: 'include',
        }
      },
      invalidatesTags: [TagTypes.customer],
    }),

    // getProfile: build.query<IUser, void>({
    //   query: () => ({
    //     url: `${CUSTOMER_URL}/profile`,
    //     method: 'GET',
    //     withCredentials: true,
    //   }),
    //   providesTags: [TagTypes.customer],
    //   async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
    //     try {
    //       const { data } = await queryFulfilled
    //       //console.log('from customer apis', data)

    //       // Directly set the profile in Redux
    //       dispatch(setUserProfile(data))
    //     } catch (error) {
    //       console.error('Failed to fetch user profile:', error)
    //     }
    //   },
    // }),

    getProfile: build.query({
      query: () => {
        // //console.log('from customer apis slice', payload)
        return {
          url: `${CUSTOMER_URL}/profile`,
          method: 'GET',
          withCredentials: true,
          // credentials: 'include',
        }
      },
      providesTags: [TagTypes.customer],
    }),

    logoutCustomer: build.mutation<void, void>({
      query: () => ({
        url: `${CUSTOMER_URL}/customer-logout`,
        method: 'POST',
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled
          dispatch(clearUserProfile()) // Clear profile on logout
        } catch (error) {
          console.error('Failed to logout:', error)
        }
      },
      invalidatesTags: [TagTypes.customer],
    }),
  }),
  overrideExisting: false,
})

export const {
  useRegisterCustomerMutation,
  useLoginCustomerMutation,
  useGetProfileQuery,
  useLogoutCustomerMutation,
} = customerApi
