import { createContext, ReactNode, useContext, useState } from 'react'

type PriceRangeContextType = {
  priceRange: [number, number]
  setPriceRange: (val: [number, number]) => void
}

const PriceRangeContext = createContext<PriceRangeContextType | undefined>(
  undefined
)

export const PriceRangeProvider = ({ children }: { children: ReactNode }) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000])
  return (
    <PriceRangeContext.Provider value={{ priceRange, setPriceRange }}>
      {children}
    </PriceRangeContext.Provider>
  )
}

export const usePriceRange = () => {
  const context = useContext(PriceRangeContext)
  if (!context)
    throw new Error('usePriceRange must be used inside PriceRangeProvider')
  return context
}
