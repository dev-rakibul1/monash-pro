// utils/auth.ts

import { customerApi } from '@/redux/APIs/customers/customerAPIs'

export const isUserLoggedIn = async (dispatch: any): Promise<boolean> => {
  try {
    // RTK Query এর getProfile endpoint call
    const result = await dispatch(
      // @ts-ignore
      customerApi.endpoints.getProfile.initiate()
    ).unwrap()

    // যদি profile data আসে → logged in
    return !!result?.data
  } catch (error) {
    return false
  }
}
