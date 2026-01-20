import { TagTypes } from '@/redux/tags/tagTypes'
import { baseApi } from '../BaseAPIs'

const FORGOT_PASSWORD = '/verify-auth'

export const forgotPasswordApi = baseApi.injectEndpoints({
  endpoints: build => ({
    forgotPassword: build.mutation({
      query: data => {
        return {
          url: `${FORGOT_PASSWORD}/forgot-password`,
          method: 'POST',
          body: data,
        }
      },
      invalidatesTags: [TagTypes.forgotPassword],
    }),
    verifyOtp: build.mutation({
      query: data => {
        console.log('from rtk query verify', data)
        return {
          url: `${FORGOT_PASSWORD}/verify-otp`,
          method: 'POST',
          body: data,
        }
      },
      invalidatesTags: [TagTypes.forgotPassword],
    }),
    resendOtp: build.mutation({
      query: data => {
        return {
          url: `${FORGOT_PASSWORD}/resend-otp`,
          method: 'POST',
          body: data,
        }
      },
      invalidatesTags: [TagTypes.forgotPassword],
    }),
    resetPassword: build.mutation({
      query: data => {
        return {
          url: `${FORGOT_PASSWORD}/reset-password`,
          method: 'POST',
          body: data,
        }
      },
      invalidatesTags: [TagTypes.forgotPassword],
    }),
  }),
})

export const {
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useResetPasswordMutation,
} = forgotPasswordApi
