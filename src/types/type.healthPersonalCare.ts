// types/healthPersonalCare.ts
import { Dayjs } from 'dayjs'

/* --- Option unions (matches Select options) --- */
export type UsageType =
  | 'external_use'
  | 'internal_use'
  | 'oral_use'
  | 'topical_use'
  | 'hair_care'
  | 'skin_care'
  | 'personal_hygiene'
  | 'pain_relief'
  | 'first_aid'
  | 'baby_care'
  | 'dental_care'

export type DosageForm =
  | 'tablet'
  | 'syrup'
  | 'capsule'
  | 'cream'
  | 'gel'
  | 'spray'
  | 'drops'
  | 'lotion'
  | 'inhaler'
  | 'patch'
  | 'powder'
  | 'oil'
  | 'ointment'

export type TargetAgeGroup = 'adult' | 'children' | 'all_ages'

export type HealthCategory =
  | 'supplement'
  | 'medicine'
  | 'personal_care'
  | 'baby_care'
  | 'first_aid'

export type IngredientsType = 'herbal' | 'chemical' | 'organic'

/* --- Main form values interface --- */
export interface IHealthPersonalCareFormValues {
  productLine?: string

  usageType?: UsageType | (string & {})
  dosageForm?: DosageForm | (string & {})

  // tags -> free-form strings
  ingredients?: string[]
  activeIngredients?: string[]

  volume?: string // e.g., "100 ml"

  /**
   * expiryDate: DatePicker returns Dayjs unless converted.
   * Use Dayjs | string | null here; convert to ISO when persisting.
   */
  expiryDate?: Dayjs | string | null

  warnings?: string

  manufacturer?: string
  brand?: string
  storageInstructions?: string

  targetAgeGroup?: TargetAgeGroup | (string & {})
  healthCategory?: HealthCategory | (string & {})
  sideEffects?: string[] // tags

  storageTemperature?: string
  ingredientsType?: IngredientsType | (string & {})

  weight?: number // kg

  notes?: string

  // checkbox
  prescriptionRequired?: boolean
}
