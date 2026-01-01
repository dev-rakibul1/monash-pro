export type VehicleType = 'car' | 'bike' | 'truck' | 'bus' | 'van' | 'suv'

export type Material =
  | 'metal'
  | 'steel'
  | 'aluminium'
  | 'wood'
  | 'plastic'
  | 'carbon_fiber'

export type Color =
  | 'black'
  | 'white'
  | 'red'
  | 'blue'
  | 'yellow'
  | 'silver'
  | 'grey'
export type Durability = 'low' | 'medium' | 'high' | 'premium'
export type InstallationType =
  | 'plug_and_play'
  | 'adhesive_mount'
  | 'screw_mount'
  | 'clip_on'

// dimensions sub-object
export interface Dimensions {
  length?: number // cm
  width?: number // cm
  height?: number // cm
}

// main form values type
export interface IAutomotiveAccessoryFormValues {
  productId: string
  vehicleType?: VehicleType | string
  compatibleModels?: string[] // Select mode="tags"
  material?: Material | string
  color?: Color | string
  weight?: number // kg
  durability?: Durability | string
  dimensions?: Dimensions
  installationType?: InstallationType | string
  features?: string[] // Select mode="tags"
  warrantyMonths?: number
  originCountry?: string

  // textareas
  compatibilityNote?: string
  usageInstructions?: string
  maintenance?: string

  // booleans (checkboxes)
  waterproof?: boolean
  heatResistant?: boolean
  shockproof?: boolean
}
