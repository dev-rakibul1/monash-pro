'use client'

import { ENUM_PRODUCT_TYPE } from '@/lib/role'
import { IProduct } from '@/types/type.product'

/* ================= RESULT TYPE DEFINITION ================= */
export type ProductAllFieldsResult = {
  /* COMMON */
  colors: string[]
  sizes: string[]
  material: string
  warranty: string

  /* VARIANTS AGGREGATED */
  ram: string
  rom: string
  sku: string[]
  imeiNumber: string[]

  /* MOBILE PHONES */
  isOfficial: boolean
  realiseDate: string
  operatingSystem: string
  antutuScore: number
  batteryCapacity: string
  bluetooth: string
  bodyMaterial: string
  boxContent: string[]
  cameraFeatures: string
  chargingWatt: string
  chipset: string
  cpu: string
  dimensions: string
  displaySize: string
  displayType: string
  frontCamera: string
  frontVideoRec: string
  gpu: string
  has3_5mmJack: boolean
  infraredPort: boolean
  ipRating: string
  loudspeakerType: string
  memoryCardSlot: string
  networkTech: string
  nfc: boolean
  protection: string
  radio: boolean
  rearCamera: string
  refreshRate: string
  resolution: string
  sensors: string[]
  simType: string
  status: string
  ui: string
  usb: string
  videoRecording: string
  weight: string
  wifi: string
  wirelessCharging: boolean

  /* SMART WATCH */
  type: string
  os: string
  cellular: boolean
  batteryLife: number
  waterResistance: string
  strapWidth: string[]

  /* CLOTHING */
  fit: string
  season: string
  closureType: string
  clotheLength: string

  /* SHOES */
  soleMaterial: string
  heelHeight: number
  toeShape: string
  outsoleType: string
  isWaterproof: boolean
  isSlipResistant: boolean
  gender: string

  /* COMPUTER */
  processor: string
  ports: string[]

  /* BEAUTY */
  shades: string[]
  skinType: string[]
  hairType: string[]
  expiryDate: string
  volume: string

  /* BOOK */
  author: string
  language: string
  pages: number

  /* ELECTRONICS */
  voltage: string
  energyRating: string

  /* GROCERY */
  ingredients: string[]
  expiry: string

  /* MEDICINE */
  dosage: string
  prescriptionRequired: boolean

  /* FURNITURE */
  roomType: string
  furnitureType: string

  /* SPORTS */
  sportType: string
  equipmentType: string

  /* TOYS */
  toyType: string
  ageGroup: string

  /* AUTOMOTIVE */
  vehicleType: string
  compatibleModels: string[]

  /* GADGET */
  powerSource: string

  /* GARDENING */
  toolType: string
}

/* ================= DEFAULT VALUES (Must match Type) ================= */
const DEFAULT_FIELDS: ProductAllFieldsResult = {
  colors: [],
  sizes: [],
  material: '',
  warranty: '',

  ram: 'N/A',
  rom: 'N/A',
  sku: [],
  imeiNumber: [],

  /* Mobile */
  isOfficial: false,
  realiseDate: '',
  operatingSystem: '',
  antutuScore: 0,
  batteryCapacity: '',
  bluetooth: '',
  bodyMaterial: '',
  boxContent: [],
  cameraFeatures: '',
  chargingWatt: '',
  chipset: '',
  cpu: '',
  dimensions: '',
  displaySize: '',
  displayType: '',
  frontCamera: '',
  frontVideoRec: '',
  gpu: '',
  has3_5mmJack: false,
  infraredPort: false,
  ipRating: '',
  loudspeakerType: '',
  memoryCardSlot: '',
  networkTech: '',
  nfc: false,
  protection: '',
  radio: false,
  rearCamera: '',
  refreshRate: '',
  resolution: '',
  sensors: [],
  simType: '',
  status: '',
  ui: '',
  usb: '',
  videoRecording: '',
  weight: '',
  wifi: '',
  wirelessCharging: false,

  /* Watch */
  type: '',
  os: '',
  cellular: false,
  batteryLife: 0,
  waterResistance: '',
  strapWidth: [],

  /* Clothing */
  fit: '',
  season: '',
  closureType: '',
  clotheLength: '',

  /* Shoes */
  soleMaterial: '',
  heelHeight: 0,
  toeShape: '',
  outsoleType: '',
  isWaterproof: false,
  isSlipResistant: false,
  gender: '',

  /* Computer */
  processor: '',
  ports: [],

  /* Beauty */
  shades: [],
  skinType: [],
  hairType: [],
  expiryDate: '',
  volume: '',

  /* Book */
  author: '',
  language: '',
  pages: 0,

  /* Electronics */
  voltage: '',
  energyRating: '',

  /* Grocery */
  ingredients: [],
  expiry: '',

  /* Medicine */
  dosage: '',
  prescriptionRequired: false,

  /* Furniture */
  roomType: '',
  furnitureType: '',

  /* Sports */
  sportType: '',
  equipmentType: '',

  /* Toys */
  toyType: '',
  ageGroup: '',

  /* Automotive */
  vehicleType: '',
  compatibleModels: [],

  /* Gadget */
  powerSource: '',

  /* Gardening */
  toolType: '',
}

/* ================= HELPER FUNCTIONS ================= */

// Helper to safely convert Date to String
const formatDate = (date?: string | Date): string => {
  if (!date) return ''
  if (date instanceof Date) return date.toISOString().split('T')[0]
  return String(date)
}

/* ================= HOOK IMPLEMENTATION ================= */
export const useProductAllFields = (
  data?: IProduct,
): ProductAllFieldsResult => {
  if (!data) {
    return DEFAULT_FIELDS
  }

  // Common Variants Processing (Safe Access)
  const variants = data.variants ?? []

  // Extract Unique RAM/ROM Strings safely
  const ramDisplay =
    variants.length > 0
      ? [
          ...new Set(variants.map(v => v.ram).filter((v): v is string => !!v)),
        ].join(' / ') || 'N/A'
      : 'N/A'

  const romDisplay =
    variants.length > 0
      ? [
          ...new Set(variants.map(v => v.rom).filter((v): v is string => !!v)),
        ].join(' / ') || 'N/A'
      : 'N/A'

  // Extract SKU and IMEI
  const skus = variants.map(v => v.sku).filter((v): v is string => !!v)
  const imeis = variants.map(v => v.imeiNumber).filter((v): v is string => !!v)

  switch (data.productType) {
    case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
      return {
        ...DEFAULT_FIELDS,
        // Variants Data
        ram: ramDisplay,
        rom: romDisplay,
        sku: skus,
        imeiNumber: imeis,

        // Mobile Specifics (Using Null Coalescing ??)
        isOfficial: data.mobilePhonesDetails?.isOfficial ?? false,
        realiseDate: data.mobilePhonesDetails?.realiseDate ?? '',
        operatingSystem: data.mobilePhonesDetails?.operatingSystem ?? '',
        antutuScore: data.mobilePhonesDetails?.antutuScore ?? 0,
        batteryCapacity: data.mobilePhonesDetails?.batteryCapacity ?? '',
        bluetooth: data.mobilePhonesDetails?.bluetooth ?? '',
        bodyMaterial: data.mobilePhonesDetails?.bodyMaterial ?? '',
        boxContent: data.mobilePhonesDetails?.boxContent ?? [],
        cameraFeatures: data.mobilePhonesDetails?.cameraFeatures ?? '',
        chargingWatt: data.mobilePhonesDetails?.chargingWatt ?? '',
        chipset: data.mobilePhonesDetails?.chipset ?? '',
        colors: data.mobilePhonesDetails?.colors ?? [],
        cpu: data.mobilePhonesDetails?.cpu ?? '',
        dimensions: data.mobilePhonesDetails?.dimensions ?? '',
        displaySize: data.mobilePhonesDetails?.displaySize ?? '',
        displayType: data.mobilePhonesDetails?.displayType ?? '',
        frontCamera: data.mobilePhonesDetails?.frontCamera ?? '',
        frontVideoRec: data.mobilePhonesDetails?.frontVideoRec ?? '',
        gpu: data.mobilePhonesDetails?.gpu ?? '',
        has3_5mmJack: data.mobilePhonesDetails?.has3_5mmJack ?? false,
        infraredPort: data.mobilePhonesDetails?.infraredPort ?? false,
        ipRating: data.mobilePhonesDetails?.ipRating ?? '',
        loudspeakerType: data.mobilePhonesDetails?.loudspeakerType ?? '',
        memoryCardSlot: data.mobilePhonesDetails?.memoryCardSlot ?? '',
        networkTech: data.mobilePhonesDetails?.networkTech ?? '',
        nfc: data.mobilePhonesDetails?.nfc ?? false,
        protection: data.mobilePhonesDetails?.protection ?? '',
        radio: data.mobilePhonesDetails?.radio ?? false,
        rearCamera: data.mobilePhonesDetails?.rearCamera ?? '',
        refreshRate: data.mobilePhonesDetails?.refreshRate ?? '',
        resolution: data.mobilePhonesDetails?.resolution ?? '',
        sensors: data.mobilePhonesDetails?.sensors ?? [],
        simType: data.mobilePhonesDetails?.simType ?? '',
        status: data.mobilePhonesDetails?.status ?? '',
        ui: data.mobilePhonesDetails?.ui ?? '',
        usb: data.mobilePhonesDetails?.usb ?? '',
        videoRecording: data.mobilePhonesDetails?.videoRecording ?? '',
        weight: data.mobilePhonesDetails?.weight ?? '',
        wifi: data.mobilePhonesDetails?.wifi ?? '',
        wirelessCharging: data.mobilePhonesDetails?.wirelessCharging ?? false,
      }

    case ENUM_PRODUCT_TYPE.SMART_WATCHES:
      return {
        ...DEFAULT_FIELDS,
        colors: data.smartWatchesDetails?.colors ?? [],
        sizes: data.smartWatchesDetails?.sizes ?? [],
        type: data.smartWatchesDetails?.type ?? '',
        os: data.smartWatchesDetails?.os ?? '',
        cellular: data.smartWatchesDetails?.cellular ?? false,
        batteryLife: data.smartWatchesDetails?.batteryLife ?? 0,
        waterResistance: data.smartWatchesDetails?.waterResistance ?? '',
        // FIX: Ensure array type for strapWidth
        strapWidth: data.smartWatchesDetails?.strapWidth
          ? [String(data.smartWatchesDetails.strapWidth)]
          : [],
        warranty: data.smartWatchesDetails?.warranty ?? '',
      }

    case ENUM_PRODUCT_TYPE.CLOTHING:
      return {
        ...DEFAULT_FIELDS,
        colors: data.clothingDetails?.colors ?? [],
        sizes: data.clothingDetails?.sizes ?? [],
        material: data.clothingDetails?.material ?? '',
        season: data.clothingDetails?.season ?? '',
        fit: data.clothingDetails?.fit ?? '',
        closureType: data.clothingDetails?.closureType ?? '',
        clotheLength: data.clothingDetails?.clotheLength ?? '',
      }

    case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
      return {
        ...DEFAULT_FIELDS,
        colors: data.shoesFootwearDetails?.colors ?? [],
        sizes: data.shoesFootwearDetails?.sizes ?? [],
        material: data.shoesFootwearDetails?.material ?? '',
        soleMaterial: data.shoesFootwearDetails?.soleMaterial ?? '',
        heelHeight: data.shoesFootwearDetails?.heelHeight ?? 0,
        toeShape: data.shoesFootwearDetails?.toeShape ?? '',
        outsoleType: data.shoesFootwearDetails?.outsoleType ?? '',
        isWaterproof: data.shoesFootwearDetails?.isWaterproof ?? false,
        isSlipResistant: data.shoesFootwearDetails?.isSlipResistant ?? false,
        gender: data.shoesFootwearDetails?.gender ?? '',
      }

    case ENUM_PRODUCT_TYPE.COMPUTERS_LAPTOPS:
      return {
        ...DEFAULT_FIELDS,
        processor: data.computersLaptopsDetails?.processor ?? '',
        gpu: data.computersLaptopsDetails?.gpu ?? '',
        ports: data.computersLaptopsDetails?.ports ?? [],
      }

    case ENUM_PRODUCT_TYPE.BEAUTY_COSMETICS:
      return {
        ...DEFAULT_FIELDS,
        shades: data.beautyCosmeticsDetails?.shades ?? [],
        skinType: data.beautyCosmeticsDetails?.skinType ?? [],
        hairType: data.beautyCosmeticsDetails?.hairType ?? [],
        expiryDate: formatDate(data.beautyCosmeticsDetails?.expiryDate!),
        volume: data.beautyCosmeticsDetails?.volume ?? '',
      }

    case ENUM_PRODUCT_TYPE.BOOKS_STATIONERY:
      return {
        ...DEFAULT_FIELDS,
        author: data.booksStationeryDetails?.author ?? '',
        // FIX: Convert Enum/Number to String safely
        language: data.booksStationeryDetails?.language
          ? String(data.booksStationeryDetails.language)
          : '',
        pages: data.booksStationeryDetails?.pages ?? 0,
      }

    case ENUM_PRODUCT_TYPE.ELECTRONICS:
      return {
        ...DEFAULT_FIELDS,
        voltage: data.electronicsDetails?.voltage ?? '',
        // FIX: Handle number to string conversion
        energyRating: data.electronicsDetails?.energyRating
          ? String(data.electronicsDetails.energyRating)
          : '',
      }

    case ENUM_PRODUCT_TYPE.GROCERIES:
      return {
        ...DEFAULT_FIELDS,
        ingredients: data.groceriesDetails?.ingredients ?? [],
        // FIX: Safe Date Formatting
        expiry: formatDate(data.groceriesDetails?.expiryDate!),
      }

    case ENUM_PRODUCT_TYPE.MEDICINE_PHARMACY:
      return {
        ...DEFAULT_FIELDS,
        dosage: data.medicinePharmacyDetails?.dosage ?? '',
        prescriptionRequired:
          data.medicinePharmacyDetails?.prescriptionRequired ?? false,
      }

    case ENUM_PRODUCT_TYPE.FURNITURE:
      return {
        ...DEFAULT_FIELDS,
        roomType: data.furnitureDetails?.roomType ?? '',
        furnitureType: data.furnitureDetails?.furnitureType ?? '',
      }

    case ENUM_PRODUCT_TYPE.SPORTS_FITNESS:
      return {
        ...DEFAULT_FIELDS,
        sportType: data.sportsFitnessDetails?.sportType ?? '',
        equipmentType: data.sportsFitnessDetails?.equipmentType ?? '',
      }

    case ENUM_PRODUCT_TYPE.TOYS_GAMES:
      return {
        ...DEFAULT_FIELDS,
        toyType: data.toysGamesDetails?.toyType ?? '',
        ageGroup: data.toysGamesDetails?.ageGroup ?? '',
      }

    case ENUM_PRODUCT_TYPE.AUTOMOTIVE_ACCESSORIES:
      return {
        ...DEFAULT_FIELDS,
        vehicleType: data.automotiveAccessoriesDetails?.vehicleType ?? '',
        compatibleModels:
          data.automotiveAccessoriesDetails?.compatibleModels ?? [],
      }

    case ENUM_PRODUCT_TYPE.GADGET_TOOLS:
      return {
        ...DEFAULT_FIELDS,
        powerSource: data.gadgetToolsDetails?.powerSource ?? '',
      }

    case ENUM_PRODUCT_TYPE.GARDENING_TOOLS:
      return {
        ...DEFAULT_FIELDS,
        toolType: data.gardeningToolsDetails?.toolType ?? '',
      }

    default:
      return DEFAULT_FIELDS
  }
}
