import { IProduct } from '@/types/type.product'

export const calculatePricing = (product: IProduct) => {
  const sellingPrice = product.sellingPrice || 0
  const discount = product.discount || 0
  const discountPrice =
    discount > 0 ? sellingPrice * (1 - discount / 100) : sellingPrice

  return {
    discountPrice,
    hasDiscount: discount > 0,
    isOutOfStock: product.stock === 0,
  }
}
