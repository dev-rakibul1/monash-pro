// Watch specific fields
export interface IWatchDetails {
  type: 'smartwatch' | 'analog' | 'digital' | 'hybrid' | 'luxury'
  os: string
  cellular?: boolean
  batteryLife?: number // in hours
  colors?: string[]
  waterResistance?: string // e.g., '50m', '100m'
  strapWidth?: string // e.g., '20mm', '22mm'
  warranty?: string // e.g., '2 years', '1 year'
  sizes?: string[] // e.g., 'small', 'medium', 'large'
}
