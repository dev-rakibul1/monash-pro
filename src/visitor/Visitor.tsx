// src/hooks/useVisitorId.ts
'use client'
import { useCallback, useState } from 'react'

/**
 * useVisitorId
 * ------------
 * Reusable hook to generate and keep a visitorId.
 */
export function useVisitorId() {
  const [visitorId, setVisitorId] = useState<string | null>(null)

  /**
   * Call this whenever you want a fresh visitor ID.
   * It will update state and also return the new id.
   */
  const generateVisitorId = useCallback(() => {
    const id = crypto.randomUUID()
    setVisitorId(id)
    //console.log('Generated visitor ID:', id)
    return id
  }, [])

  return { visitorId, generateVisitorId }
}
