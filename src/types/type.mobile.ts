type OSType = 'Android' | 'iOS' | 'Other'

export interface IMobileDetails {
  isOfficial: boolean
  realiseDate: string
  operatingSystem: OSType | string
  productId: string

  ram?: string
  rom?: string
  sku?: string
  imeiNumber?: string
}
