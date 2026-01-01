import { ENUM_PRODUCT_TYPE } from '@/lib/role'
import { IProduct } from '@/types/type.product'

type VariantResult = {
  colors: string[]
  sizes: string[]
}

export const useProductVariantFields = (data?: IProduct): VariantResult => {
  if (!data) {
    return { colors: [], sizes: [] }
  }

  console.log('from proudct variant fields', data)

  switch (data.productType) {
    case ENUM_PRODUCT_TYPE.SMART_WATCHES:
      return {
        colors: data.smartWatchesDetails?.colors ?? [],
        sizes: data.smartWatchesDetails?.sizes ?? [],
      }

    case ENUM_PRODUCT_TYPE.CLOTHING:
      return {
        colors: data.clothingDetails?.colors ?? [],
        sizes: data.clothingDetails?.sizes ?? [],
      }

    case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
      return {
        colors: data.shoesFootwearDetails?.colors ?? [],
        sizes: data.shoesFootwearDetails?.sizes ?? [],
      }

    default:
      return {
        colors: [],
        sizes: [],
      }
  }
}
