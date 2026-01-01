// types/groceries.ts
import { Dayjs } from 'dayjs'

/* --- Option unions --- */
export type PackagingType = 'bottle' | 'tube' | 'jar' | 'box' | 'pump' | 'spray'

/* --- Nested types --- */
export interface NutritionalInfo {
  calories?: number
  fat?: number
  carbs?: number
  protein?: number
}

/* --- Main form values interface --- */
export interface IGroceriesFormValues {
  productLine?: string
  weight?: number // kg
  // DatePicker returns a Dayjs instance unless transformed
  expiryDate?: Dayjs | string | null

  storageInstructions?: string
  ingredients?: string[] // Select mode="tags"

  nutritionalInfo?: NutritionalInfo

  allergens?: string[] // Select mode="tags"
  packagingType?: PackagingType | (string & {})

  // checkbox attributes
  organic?: boolean
  glutenFree?: boolean
  vegan?: boolean
}
