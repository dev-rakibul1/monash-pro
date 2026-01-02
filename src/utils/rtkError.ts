import { SerializedError } from '@reduxjs/toolkit'
import { FetchBaseQueryError } from '@reduxjs/toolkit/query'

export const getRTKErrorMessage = (
  error: FetchBaseQueryError | SerializedError
): string => {
  // API error (backend থেকে আসছে)
  if ('status' in error) {
    const data = error.data as { message?: string }
    return data?.message || 'Server error'
  }

  // JS / network error
  return error.message || 'Something went wrong'
}
