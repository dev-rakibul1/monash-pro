// slices/userSlice.ts
import { IUser } from '@/types/Common'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UserState {
  profile: IUser | null
}

const initialState: UserState = {
  profile: null,
}

const userSlice = createSlice({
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

export const { setUserProfile, clearUserProfile } = userSlice.actions
export default userSlice.reducer
