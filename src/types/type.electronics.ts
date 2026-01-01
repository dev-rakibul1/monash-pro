// types/electronics.ts
import { Dayjs } from 'dayjs'

/* --- Option unions --- */
export type PowerSource = 'battery' | 'electric' | 'solar'
export type EnergyRating = 'a_plus_plus' | 'a_plus' | 'a' | 'b' | 'c'
export type ElectronicMaterial =
  | 'plastic'
  | 'metal'
  | 'glass'
  | 'wood'
  | 'rubber'
  | 'ceramic'
  | 'stainless_steel'
  | 'aluminum'
  | 'copper'
  | 'composite'

/* booleanOptions is a select storing strings 'true' | 'false' — map to boolean or keep string if you store that */
export type BooleanSelect = 'true' | 'false' | boolean

/* --- Nested types --- */
export interface Dimensions {
  length?: number
  width?: number
  height?: number
}

/* --- Main form values interface --- */
export interface IElectronicsFormValues {
  productLine?: string
  powerSource?: PowerSource | (string & {})
  voltage?: string
  amperage?: string
  energyRating?: EnergyRating | (string & {})
  Electronicmaterial?: ElectronicMaterial | (string & {})

  weight?: number
  /**
   * The DatePicker in your form returns a Dayjs object (unless you call getValueFromEvent to convert).
   * Keep Dayjs in the type, or use `string`/ISO if you transform it before saving.
   */
  releaseDate?: Dayjs | string | null

  // dimensions stored as nested object
  dimensions?: Dimensions

  // tags mode -> free-form strings
  features?: string[]
  color?: string[] // available colors (tags)
  accessoriesIncluded?: string[]
  safetyCertifications?: string[]

  originCountry?: string
  warranty?: string
  manualUrl?: string

  // energy efficient select uses 'true' | 'false' strings in the UI; you may convert to boolean
  isEnergyEfficient?: BooleanSelect

  manualText?: string
  notes?: string
}
