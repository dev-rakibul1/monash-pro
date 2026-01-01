import { IUser } from '@/types/Common'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UserProfileState {
  profile: IUser | null
}

const initialState: UserProfileState = {
  profile: null,
}

const userProfileSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action: PayloadAction<IUser>) => {
      state.profile = action.payload
    },
    clearUserProfile: (state) => {
      state.profile = null
    },
  },
})

export const { setUserProfile, clearUserProfile } = userProfileSlice.actions
export default userProfileSlice.reducer
