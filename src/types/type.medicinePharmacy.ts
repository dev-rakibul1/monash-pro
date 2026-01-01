// types/medicinePharmacy.ts
import { Dayjs } from 'dayjs'

/* --- Option unions (matches Select options) --- */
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
export interface IMedicinePharmacyFormValues {
  // required on UI, but keep optional in typing (AntD may omit)
  activeIngredients?: string[] // Select mode="tags" (free-form)

  // basic info
  dosage?: string // e.g., "500 mg", "2 teaspoons"
  form?: DosageForm | (string & {}) // stored under key 'form' in the form

  // dates / warnings
  expirationDate?: Dayjs | string | null
  warnings?: string

  // manufacturer / storage / safety
  manufacturer?: string
  storageInstructions?: string
  sideEffects?: string[] // Select mode="tags"

  // classification
  targetAgeGroup?: TargetAgeGroup | (string & {})
  healthCategory?: HealthCategory | (string & {})
  ingredientsType?: IngredientsType | (string & {})

  // identifiers / approvals
  batchNumber?: string
  approvalAuthority?: string

  // physical / volume
  weight?: number // kg
  volume?: string // e.g., "100 ml"

  // misc
  features?: string[] // Select mode="tags"
  usageInstructions?: string
  maintenance?: string

  // checkbox
  prescriptionRequired?: boolean
}
