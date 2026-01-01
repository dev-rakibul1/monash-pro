// types/shoes.ts

/* --- Option unions --- */
export type SizeString = string // sizes are free-form tags (e.g., '38', '9 US', 'M')
export type Material =
  | 'leather'
  | 'synthetic'
  | 'canvas'
  | 'rubber'
  | 'textile'
  | (string & {})

export type SoleMaterial =
  | 'rubber'
  | 'leather'
  | 'foam'
  | 'synthetic'
  | (string & {})

export type ClosureType =
  | 'lace'
  | 'zipper'
  | 'velcro'
  | 'buckle'
  | 'slip_on'
  | (string & {})

export type Season =
  | 'summer'
  | 'winter'
  | 'rainy'
  | 'all_season'
  | (string & {})

export type Gender = 'men' | 'women' | 'kids' | 'unisex' | (string & {})

export type ToeShape = 'round' | 'pointed' | 'square' | 'almond' | (string & {})

export type OutsoleType =
  | 'flat'
  | 'wedge'
  | 'platform'
  | 'heel'
  | 'sneaker'
  | (string & {})

/* --- Main form values interface --- */
export interface IShoesFormValues {
  // tags / arrays
  sizes?: SizeString[] // Select mode="tags"
  colors?: string[] // Select mode="tags"

  // simple selects
  material?: Material
  soleMaterial?: SoleMaterial
  closureType?: ClosureType
  season?: Season
  gender?: Gender
  toeShape?: ToeShape
  outsoleType?: OutsoleType

  // numeric
  heelHeight?: number // cm
  weight?: number // kg

  // free-form tags
  insoleMaterial?: string[] // Select mode="tags" (allows custom values)

  // product attributes (checkboxes)
  isWaterproof?: boolean
  isSlipResistant?: boolean
}
