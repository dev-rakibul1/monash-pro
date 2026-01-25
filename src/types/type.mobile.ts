export type OSType = 'Android' | 'iOS' | 'Other'

export interface IMobileDetails {
  isOfficial: boolean
  realiseDate: string
  operatingSystem?: OSType | string
  productId: string
  antutuScore?: number
  batteryCapacity?: string
  bluetooth?: string
  bodyMaterial?: string
  boxContent: string[]
  cameraFeatures?: string
  chargingWatt?: string
  chipset?: string
  colors: string[]
  cpu?: string
  dimensions?: string
  displaySize?: string
  displayType?: string
  frontCamera?: string
  frontVideoRec?: string
  gpu?: string
  has3_5mmJack: boolean
  infraredPort?: boolean
  ipRating?: string
  loudspeakerType?: string
  memoryCardSlot?: string
  networkTech?: string
  nfc?: boolean
  protection?: string
  radio?: boolean
  rearCamera?: string
  refreshRate?: string
  releaseDate?: string
  resolution?: string
  sensors: string[]
  simType?: string
  status?: string
  ui?: string
  usb?: string
  videoRecording?: string
  weight?: string
  wifi?: string
  wirelessCharging?: boolean

  ram?: string
  rom?: string
  sku?: string
  imeiNumber?: string
}
