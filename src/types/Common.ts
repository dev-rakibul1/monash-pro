export interface IThemeColors {
  // BRAND COLORS
  primary: string
  primaryLight: string
  primaryDark: string

  // SEMANTIC COLORS
  success: string
  warning: string
  error: string
  info: string

  // TEXT COLORS
  textPrimary: string
  textSecondary: string
  textMuted: string
  textOnPrimary: string

  // BACKGROUND COLORS
  bgBase: string
  bgSurface: string
  bgElevated: string

  // BORDERS + SHADOWS
  borderColor: string
  borderRadiusSm: number
  borderRadiusMd: number
  borderRadiusLg: number
  shadowSm: string
  shadowMd: string
  shadowLg: string

  // ECOMMERCE SPECIAL TOKENS
  priceColor: string
  discountColor: string
  ratingColor: string
  badgeNew: string
  badgeSale: string

  // CONTROL SIZES
  controlHeightSm: number
  controlHeightMd: number
  controlHeightLg: number
}

export const role = 'customer'

export type ICategory = {
  id: string
  name: string
  description?: string
  image?: string
  productsCount: number
  isTopCategory?: boolean
  createdAt: string
  updatedAt: string
}

// Type for Daily Offer
export type IDailyOffer = {
  _id: string
  category?: string
  description?: string
  offer: string
  imageUrl?: string
  isDailyOffer: boolean
  createdAt: string
  updatedAt: string
}

export const footer01 = [
  'Staples',
  'Beverages',
  'Personal Care',
  'Home Care',
  'Baby Care',
  'Vegetables & Fruits',
  'Snacks & Foods',
  'Dairy & Bakery',
]
export const footer02 = [
  'About Us',
  'Terms & Conditions',
  'FAQ',
  'Privacy Policy',
  'E-waste Policy',
  'Cancellation & Return Policy',
]

export interface ISlide {
  id: number
  title: string
  description: string
  image: string
  btnColor: string
  textColor: string
  logo: string
}

export interface ITopSlide {
  id: number
  title: string
  description: string
  image: string
  topTitle: string
}

export interface ITopCategory {
  id: number
  title: string
  image: string
  description: string
  link: string
}

// Common status type
export type ProductStatus = 'active' | 'inactive' | 'draft' | 'out_of_stock'

// Category
export interface Category {
  id: string
  name: string
  slug: string
  parentId?: string
  children?: Category[]
}

// Variant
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

// Review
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

// Answer
export interface Answer {
  id: string
  user: string
  answer: string
  date: string
}

// FAQ
export interface FAQ {
  id: string
  user: string
  question: string
  answers: Answer[]
  date: string
}

// Category
export interface Category {
  id: string
  name: string
  slug: string
  parentId?: string
  children?: Category[]
}

// Variant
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

// Review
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

// Answer
export interface Answer {
  id: string
  user: string
  answer: string
  date: string
}

// FAQ
export interface FAQ {
  id: string
  user: string
  question: string
  answers: Answer[]
  date: string
}

export enum ENUM_PRODUCT_TYPE {
  ELECTRONICS = 'electronics',
  FURNITURE = 'furniture',
  CLOTHING = 'clothing',
  TOYS = 'toys',
  JEWELLERY = 'jewellery',
  SPORTS = 'sports',
  WATCH = 'watch',
  MOBILE = 'mobile',
}

export interface ApiErrorDetail {
  path: string
  message: string
}

export interface ApiErrorResponse {
  status: number
  data: {
    success: false
    message: string
    errorMessages: ApiErrorDetail[]
    stack?: string
  }
}

export type IUser = {
  address?: NewAddressFormValues[]
  id: string
  firstName: string
  middleName: string | null
  lastName: string | null
  email: string
  phoneNo: string
  nid: string | null
  dateOfBirth: string // ISO string
  gender: 'male' | 'female' | 'other'
  presentAddress: string | null
  permanentAddress: string | null
  shortDescription?: string | null
  shippingAddress: string | null
  billingAddress: string | null
  profileImage: string | null
  uniqueId: string
  password: string
  isEmailVerified: boolean
  isPhoneVerified: boolean
  status: 'active' | 'inactive' | 'suspended'
  role: 'customer' | 'admin' | 'staff' // depending on your system roles
  referralCode: string | null
  referredBy: string | null
  loyaltyPoints: number
  newsletterOptIn: boolean
  provider: string | null
  providerId: string | null
  lastLogin: string | null // ISO string
  lastPurchaseDate: string | null // ISO string
  deviceTokens: string[]
  ipHistory: string[]
  userAgentHistory: string[]
  createdAt: string // ISO string
  updatedAt: string // ISO string
}

// export interface NewAddressFormValues {
//   name: string
//   phone: string
//   street: string
//   customerId: string
//   city?: string
//   zip?: string
//   email?: string
//   country?: string
//   company?: string
//   type?: 'shipping' | 'billing'
//   isDefault?: boolean
// }

// types/Common.ts
export interface NewAddressFormValues {
  id: string
  name: string
  phone: string
  street: string
  city?: string
  zip?: string
  state?: string
  country?: string
  company?: string
  email?: string
  type?: 'shipping' | 'billing'
  isDefault?: boolean
}

export interface CreateAddressPayload extends Omit<NewAddressFormValues, 'id'> {
  id?: string
  customerId?: string
  visitorId?: string
}

export interface ISlider {
  id: string
  title?: string | null
  description?: string | null
  image: string
  link?: string | null
  priority?: number | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

type Gender = 'male' | 'female' | 'others'

export interface ICustomer {
  id: string

  firstName: string
  middleName?: string | null
  lastName: string

  email: string
  phoneNo: string
  nid?: string | null

  dateOfBirth?: Date | string | null
  gender?: Gender | null

  presentAddress?: string | null
  permanentAddress?: string | null
  storeId?: number | null

  profileImage?: string | null
  uniqueId: string
  password?: string | null

  isEmailVerified: boolean
  isPhoneVerified: boolean
  // status: CustomerStatus
  // role: CustomerRole

  referralCode?: string | null
  referredBy?: string | null
  loyaltyPoints: number
  newsletterOptIn: boolean

  provider?: string | null
  providerId?: string | null

  lastLogin?: Date | string | null
  lastPurchaseDate?: Date | string | null

  deviceTokens: string[]
  ipHistory: string[]
  userAgentHistory: string[]

  createdAt: Date | string
  updatedAt: Date | string
}
