// types/gadget.ts

/* --- Option unions --- */
export type ToolType =
  | 'power_tool'
  | 'hand_tool'
  | 'precision_tool'
  | 'cutting_tool'
  | 'measuring_tool'
  | 'plumbing_tool'
  | 'electrical_tool'
  | 'automotive_tool'
  | 'construction_tool'

export type PowerSource =
  | 'electric'
  | 'battery'
  | 'manual'
  | 'pneumatic'
  | 'hydraulic'
  | 'solar'

export type Voltage = 'v110' | 'v120' | 'v220' | 'v240' | 'none'

export type Material =
  | 'steel'
  | 'alloy_steel'
  | 'carbon_steel'
  | 'stainless_steel'
  | 'high_speed_steel'
  | 'aluminum'
  | 'plastic'
  | 'rubber'
  | 'composite'

export type Durability =
  | 'home_use'
  | 'heavy_duty'
  | 'industrial_grade'
  | 'professional_grade'

export type UsageArea =
  | 'construction'
  | 'carpentry'
  | 'plumbing'
  | 'electrical_work'
  | 'automotive'
  | 'gardening'
  | 'metal_work'
  | 'woodworking'
  | 'home_repair'

export type SafetyRating = 'basic' | 'ansi' | 'iso' | 'ce' | 'ul' | 'none'

export type HandleMaterial =
  | 'plastic'
  | 'rubber'
  | 'wood'
  | 'steel'
  | 'anti_slip'

/* --- Nested types --- */
export interface Dimensions {
  length?: number // cm
  width?: number // cm
  height?: number // cm
}

/* --- Main form values interface --- */
export interface IGadgetFormValues {
  // basic specs
  toolType?: ToolType | (string & {})
  powerSource?: PowerSource | (string & {})
  voltage?: Voltage | (string & {})
  amperage?: string // free text like "1.2 A"
  material?: Material | (string & {})
  durability?: Durability | (string & {})

  // usage / certifications
  usageArea?: UsageArea | (string & {})
  safetyRating?: SafetyRating | (string & {})
  warranty?: string

  // physical
  features?: string[] // Select mode="tags"
  weight?: number // kg
  dimensions?: Dimensions

  // performance
  noiseLevel?: string // e.g., "70 dB"
  rpmOrSpeed?: string // e.g., "3000 RPM"
  batteryCapacity?: string // e.g., "2000 mAh"

  // handle / UI
  handleMaterial?: HandleMaterial | (string & {})

  // long text
  usageInstructions?: string
  maintenance?: string

  // checkboxes
  chargerIncluded?: boolean
  waterproof?: boolean
  shockproof?: boolean
}
