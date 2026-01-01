// types/gardening.ts

/* --- Option unions --- */
export type GardeningToolType =
  | 'spade'
  | 'rake'
  | 'shear'
  | 'shovel'
  | 'hoe'
  | 'trimmer'
  | 'cutter'

export type Material =
  | 'metal'
  | 'steel'
  | 'aluminium'
  | 'wood'
  | 'plastic'
  | 'carbon_fiber'

export type HandleMaterial = 'wood' | 'rubber' | 'plastic' | 'metal'

export type Durability = 'low' | 'medium' | 'high' | 'premium'

export type PowerSource = 'battery' | 'electric' | 'solar'

/* --- Nested types --- */
export interface Dimensions {
  length?: number // cm
  width?: number // cm
  height?: number // cm
}

/* --- Main form values interface --- */
export interface IGardeningToolFormValues {
  // core
  toolType?: GardeningToolType | (string & {}) // form requires this, but make optional in typing
  material?: Material | (string & {})
  handleMaterial?: HandleMaterial | (string & {})

  // power / brand / weight
  powerSource?: PowerSource | (string & {})
  brand?: string
  weight?: number // kg

  // nested dimensions object
  dimensions?: Dimensions

  // usage / durability
  durability?: Durability | (string & {})
  usageArea?: string // free text e.g., "Garden, Lawn, Agriculture"

  // tags / long text
  features?: string[] // Select mode="tags"
  usageInstructions?: string
  maintenance?: string

  // checkboxes
  waterproof?: boolean
  rustResistant?: boolean
}
