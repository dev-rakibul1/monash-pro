import {
    Category,
    FAQ,
    LogisticsType,
    ProductStatus,
    Review,
    Variant,
} from './base'
import { IAutomotiveAccessoryFormValues } from './type.automotiveAccessory'
import { IBeautyCosmeticsFormValues } from './type.beauty'
import { IBooksStationeryFormValues } from './type.booksStationery'
import { IClothingDetails } from './type.cloth'
import { IComputerLaptopFormValues } from './type.computerLaptop'
import { IElectronicsFormValues } from './type.electronics'
import { IFurnitureDetails } from './type.furniture'
import { IGadgetFormValues } from './type.gadget'
import { IGardeningToolFormValues } from './type.gardening'
import { IGroceriesFormValues } from './type.groceries'
import { IHealthPersonalCareFormValues } from './type.healthPersonalCare'
import { IJewelleryDetails } from './type.jewellery'
import { IMedicinePharmacyFormValues } from './type.medicinePharmacy'
import { IMobileDetails } from './type.mobile'
import { IShoesFormValues } from './type.shoes'
import { ISportsDetails } from './type.sport'
import { IToyDetails } from './type.toy'
import { IWatchDetails } from './type.watch'
import { ProductType } from './unions'

// Base product interface (all common fields)
export interface IProduct {
  weight(weight: any): unknown
  warranty: string
  sku(arg0: string, sku: any): unknown
  // common fields
  id: string
  name: string
  brand: string
  model: string

  slug: string
  hasFaqs?: boolean

  sellingPrice: number
  basePrice: number
  purchasePrice: number

  discount?: number
  vats?: number
  rating: number
  reviewsCount: number
  stock: number
  description?: string

  categoryId: string
  categoryName?: string
  category?: Category

  tags: string[]
  features?: string[]
  images?: string[]
  thumbnail?: string
  brandId: string

  isNew: boolean
  isFeatured: boolean
  isBestSeller: boolean

  status: ProductStatus
  processor?: string
  unit?: string
  reOrderAlert: number
  uniqueId: string
  othersStock?: number

  isDeliveryCharge: boolean
  logisticsType: LogisticsType
  shippingCharge: number

  quantity: number
  productId: string

  message?: string

  // relations
  variants?: Variant[]
  reviews?: Review[]
  faqs?: FAQ[]

  // generic
  material?: string
  productType: ProductType

  // category-specific attributes
  specs?: Record<string, unknown>

  // Nested specific details
  clothingDetails?: IClothingDetails
  smartWatchesDetails?: IWatchDetails
  jewelleryDetails?: IJewelleryDetails
  furnitureDetails?: IFurnitureDetails
  sportsFitnessDetails?: ISportsDetails
  toysGamesDetails?: IToyDetails
  mobilePhonesDetails?: IMobileDetails
  automotiveAccessoriesDetails?: IAutomotiveAccessoryFormValues
  beautyCosmeticsDetails?: IBeautyCosmeticsFormValues
  booksStationeryDetails?: IBooksStationeryFormValues
  computerLaptopDetails?: IComputerLaptopFormValues
  electronicsDetails?: IElectronicsFormValues
  gadgetToolsDetails?: IGadgetFormValues
  gardeningToolsDetails?: IGardeningToolFormValues //gardening dupplicate
  groceriesDetails?: IGroceriesFormValues
  healthPersonalCareDetails?: IHealthPersonalCareFormValues
  medicinePharmacyDetails?: IMedicinePharmacyFormValues
  shoesFootwearDetails?: IShoesFormValues
}
