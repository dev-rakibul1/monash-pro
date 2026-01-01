'use client'

import { useGetProfileQuery } from '@/redux/APIs/customers/customerAPIs'
import { setUserProfile } from '@/redux/features/user'
import { useAppDispatch } from '@/redux/hooks'
import { useEffect } from 'react'

export const useUserSync = () => {
  const dispatch = useAppDispatch()

  // Fetch profile data using RTK Query
  const { data, isLoading, isError, refetch } = useGetProfileQuery(undefined, {
    pollingInterval: 30000, // every 30s
    refetchOnFocus: true,
    refetchOnReconnect: true,
  })

  const profileData = data?.data

  useEffect(() => {
    if (isLoading || isError || !profileData) return

    dispatch(setUserProfile(profileData))
  }, [profileData, isLoading, isError, dispatch])

  return { profileData, isLoading, isError, refetch }
}

export const UserSyncComponent = () => {
  useUserSync()
  return null
}
