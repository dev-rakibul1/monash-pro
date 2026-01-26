// utils/filterConstants.ts
import { ENUM_PRODUCT_TYPE } from '@/lib/role'

export type FilterOption = {
  label: string
  value: string | number
}

export type FilterConfig = {
  key: string // state key (e.g., 'ram', 'sizes')
  label: string // UI Display Name (e.g., 'RAM Options')
  options: FilterOption[] // Checkbox options
}

// 1. Mobile Options
const RAM_OPTIONS = [
  { label: '4GB', value: '4GB' },
  { label: '6GB', value: '6GB' },
  { label: '8GB', value: '8GB' },
  { label: '12GB', value: '12GB' },
  { label: '16GB', value: '16GB' },
]

const ROM_OPTIONS = [
  { label: '64GB', value: '64GB' },
  { label: '128GB', value: '128GB' },
  { label: '256GB', value: '256GB' },
  { label: '512GB', value: '512GB' },
  { label: '1TB', value: '1TB' },
]

// 2. Clothing/Shoes Options
const SIZE_OPTIONS = [
  { label: 'S', value: 'S' },
  { label: 'M', value: 'M' },
  { label: 'L', value: 'L' },
  { label: 'XL', value: 'XL' },
  { label: 'XXL', value: 'XXL' },
  { label: '38', value: '38' },
  { label: '40', value: '40' },
  { label: '42', value: '42' },
]

const GENDER_OPTIONS = [
  { label: 'Men', value: 'Men' },
  { label: 'Women', value: 'Women' },
  { label: 'Kids', value: 'Kids' },
]

// === MAIN CONFIG FUNCTION ===
export const getDynamicFilters = (productType: string): FilterConfig[] => {
  switch (productType) {
    case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
      return [
        { key: 'ram', label: 'RAM', options: RAM_OPTIONS },
        { key: 'rom', label: 'Storage', options: ROM_OPTIONS },
        {
          key: 'networkTech',
          label: 'Network',
          options: [
            { label: '5G', value: '5G' },
            { label: '4G', value: '4G' },
          ],
        },
      ]

    case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
    case ENUM_PRODUCT_TYPE.CLOTHING:
      return [
        { key: 'sizes', label: 'Size', options: SIZE_OPTIONS },
        { key: 'gender', label: 'Gender', options: GENDER_OPTIONS },
        {
          key: 'material',
          label: 'Material',
          options: [
            { label: 'Leather', value: 'Leather' },
            { label: 'Cotton', value: 'Cotton' },
          ],
        },
      ]

    case ENUM_PRODUCT_TYPE.SMART_WATCHES:
      return [
        {
          key: 'strapWidth',
          label: 'Strap Width',
          options: [
            { label: '20mm', value: '20mm' },
            { label: '22mm', value: '22mm' },
          ],
        },
      ]

    default:
      return [] // অন্য ক্যাটাগরির জন্য কোনো এক্সট্রা ফিল্টার নেই
  }
}
