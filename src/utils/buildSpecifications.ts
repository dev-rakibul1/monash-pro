import { useProductAllFields } from '@/hooks/useProductVariantFields'
import { ENUM_PRODUCT_TYPE } from '@/lib/role'
import { IProduct } from '@/types/type.product'

type SpecificationRow = {
  key: string
  attribute: string
  value: string
}

export const buildSpecifications = (product: IProduct): SpecificationRow[] => {
  const fields = useProductAllFields(product)
  const specs: SpecificationRow[] = []

  const push = (label: string, value?: any) => {
    if (
      value === undefined ||
      value === null ||
      value === '' ||
      (Array.isArray(value) && value.length === 0)
    ) {
      return
    }

    specs.push({
      key: `${specs.length + 1}`,
      attribute: label,
      value: Array.isArray(value) ? value.join(', ') : String(value),
    })
  }

  /* ===== COMMON ===== */
  push('Brand', product.brand)
  push('Model', product.model)
  push('Warranty', fields.warranty)

  switch (product.productType) {
    /* ================= SMART WATCH ================= */
    case ENUM_PRODUCT_TYPE.SMART_WATCHES:
      push('Type', fields.type)
      push('Operating System', fields.os)
      push('Colors', fields.colors)
      push('Sizes', fields.sizes)
      push('Battery Life', fields.batteryLife && `${fields.batteryLife} hrs`)
      push('Water Resistance', fields.waterResistance)
      push('Cellular', fields.cellular ? 'Yes' : 'No')
      break

    /* ================= CLOTHING ================= */
    case ENUM_PRODUCT_TYPE.CLOTHING:
      push('Material', fields.material)
      push('Colors', fields.colors)
      push('Sizes', fields.sizes)
      push('Season', fields.season)
      push('Fit', fields.fit)
      break

    /* ================= SHOES ================= */
    case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
      push('Material', fields.material)
      push('Colors', fields.colors)
      push('Sizes', fields.sizes)
      push('Sole Material', fields.soleMaterial)
      push('Waterproof', fields.isWaterproof ? 'Yes' : 'No')
      push('Slip Resistant', fields.isSlipResistant ? 'Yes' : 'No')
      break

    /* ================= MOBILE ================= */
    case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
      push('Operating System', fields.operatingSystem)
      push('RAM Options', fields.ram)
      push('ROM Options', fields.rom)
      break

    /* ================= COMPUTER ================= */
    case ENUM_PRODUCT_TYPE.COMPUTERS_LAPTOPS:
      push('Processor', fields.processor)
      push('GPU', fields.gpu)
      push('Ports', fields.ports)
      push('RAM Options', fields.ram)
      push('ROM Options', fields.rom)
      break

    default:
      break
  }

  return specs
}
