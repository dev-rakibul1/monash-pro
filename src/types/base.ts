// base.ts
export type ProductStatus = 'active' | 'inactive' | 'draft' | 'out_of_stock'

export type LogisticsType =
  | 'small'
  | 'medium'
  | 'large'
  | 'fragile'
  | 'frozen'
  | 'bulky'

export type ICategoryQuery = {
  slug: string // URL এর জন্য জরুরি
  searchTerm?: string // সার্চের জন্য
  page?: number // প্যাজিনেশন
  limit?: number // প্রতি পেজে কয়টি দেখাবে
  sortBy?: string // সর্টিং (price/createdAt)
  sortOrder?: 'asc' | 'desc'
  minPrice?: number
  maxPrice?: number
}

export interface IMeta {
  limit: string
  page: string
  total: string
}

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
