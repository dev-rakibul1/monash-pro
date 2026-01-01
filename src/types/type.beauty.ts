import { Dayjs } from 'dayjs'
// types/beauty.ts
/* --- Option unions (keeps selects type-safe) --- */
export type ProductLine =
  | 'skincare'
  | 'makeup'
  | 'haircare'
  | 'fragrance'
  | 'bodycare'

export type SkinType =
  | 'dry'
  | 'oily'
  | 'normal'
  | 'sensitive'
  | 'combination'
  | 'all'

export type HairType =
  | 'dry'
  | 'oily'
  | 'curly'
  | 'straight'
  | 'wavy'
  | 'frizzy'
  | 'all'

export type Shade =
  | 'red'
  | 'pink'
  | 'nude'
  | 'brown'
  | 'dark'
  | 'light'
  | 'transparent'

export type Scent =
  | 'floral'
  | 'fruity'
  | 'woody'
  | 'musk'
  | 'fresh'
  | 'sweet'
  | 'unscented'

export type Ingredient =
  | 'aloe_vera'
  | 'vitamin_c'
  | 'hyaluronic_acid'
  | 'retinol'
  | 'essential_oils'
  | 'rose_water'
  | 'glycerin'
  | 'green_tea'
  // allow free-form tags from Select mode="tags"
  | (string & {})

export type Packaging = 'bottle' | 'tube' | 'jar' | 'box' | 'pump' | 'spray'

/* --- Main form values --- */
export interface IBeautyCosmeticsFormValues {
  // main selects
  productLine?: ProductLine | (string & {}) // include string if you want to allow non-listed values
  skinType?: SkinType[] // mode="multiple"
  hairType?: HairType[] // mode="multiple"
  shades?: Shade[] // mode="multiple"
  productId: string

  // optional simple selects/tags
  scent?: Scent | (string & {}) // allow custom
  ingredients?: Ingredient[] // mode="tags" -> string[]
  packaging?: Packaging | (string & {})

  // date fields
  /**
   * The ISO string stored for the expiry date (hidden input).
   * Example: '2025-12-31T00:00:00.000Z' or null
   */
  expiryDate?: string | null

  /**
   * The visible DatePicker value (dayjs instance) used in the UI.
   * You can set to `Dayjs | null` in your form typing.
   */
  expiryDatePicker?: Dayjs | null

  // other simple fields
  volume?: string // e.g., "100 ml"
  features?: string[] // Select mode="tags"

  // boolean checkboxes
  crueltyFree?: boolean
  vegan?: boolean
}
