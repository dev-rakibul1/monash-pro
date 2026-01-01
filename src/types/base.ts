// base.ts
export type ProductStatus = 'active' | 'inactive' | 'draft' | 'out_of_stock'

export type LogisticsType =
  | 'small'
  | 'medium'
  | 'large'
  | 'fragile'
  | 'frozen'
  | 'bulky'

export interface Category {
  id: string
  name: string
  slug: string
  parentId?: string
  children?: Category[]
}

export interface Variant {
  id: string
  sku?: string
  imeiNumber?: string
  color?: string
  size?: string
  ram?: string
  rom?: string
  price: number
  stock: number
}

export interface Review {
  id: string
  user: string
  avatar: string
  rating: number
  date: string
  title: string
  content: string
  verified: boolean
}

export interface Answer {
  id: string
  user: string
  answer: string
  date: string
}

export interface FAQ {
  id: string
  user: string
  question: string
  answers: Answer[]
  date: string
}
