import { ENUM_PRODUCT_TYPE } from '@/lib/role'
import { IProduct } from '@/types/type.product'

/* ================= RESULT TYPE (FIXED SHAPE) ================= */
type ProductAllFieldsResult = {
  /* COMMON */
  colors: string[]
  sizes: string[]
  material: string
  warranty: string

  /* VARIANTS */
  ram: string[]
  rom: string[]
  sku: string[]
  imeiNumber: string[]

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

  /* MOBILE */
  isOfficial: boolean
  realiseDate: string
  operatingSystem: string

  /* COMPUTER */
  processor: string
  gpu: string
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

/* ================= DEFAULT OBJECT ================= */
const DEFAULT_FIELDS: ProductAllFieldsResult = {
  colors: [],
  sizes: [],
  material: '',
  warranty: '',

  ram: [],
  rom: [],
  sku: [],
  imeiNumber: [],

  type: '',
  os: '',
  cellular: false,
  batteryLife: 0,
  waterResistance: '',
  strapWidth: [],

  fit: '',
  season: '',
  closureType: '',
  clotheLength: '',

  soleMaterial: '',
  heelHeight: 0,
  toeShape: '',
  outsoleType: '',
  isWaterproof: false,
  isSlipResistant: false,
  gender: '',

  isOfficial: false,
  realiseDate: '',
  operatingSystem: '',

  processor: '',
  gpu: '',
  ports: [],

  shades: [],
  skinType: [],
  hairType: [],
  expiryDate: '',
  volume: '',

  author: '',
  language: '',
  pages: 0,

  voltage: '',
  energyRating: '',

  ingredients: [],
  expiry: '',

  dosage: '',
  prescriptionRequired: false,

  roomType: '',
  furnitureType: '',

  sportType: '',
  equipmentType: '',

  toyType: '',
  ageGroup: '',

  vehicleType: '',
  compatibleModels: [],

  powerSource: '',

  toolType: '',
}

/* ================= FINAL FUNCTION (SAME PATTERN) ================= */
export const useProductAllFields = (
  data?: IProduct
): ProductAllFieldsResult => {
  if (!data) {
    return DEFAULT_FIELDS
  }

  switch (data.productType) {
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
        strapWidth: data.smartWatchesDetails?.strapWidth
          ? [data.smartWatchesDetails.strapWidth]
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

    case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
      return {
        ...DEFAULT_FIELDS,
        isOfficial: data.mobilePhonesDetails?.isOfficial ?? false,
        realiseDate: data.mobilePhonesDetails?.realiseDate ?? '',
        operatingSystem: data.mobilePhonesDetails?.operatingSystem ?? '',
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
        expiryDate: data.beautyCosmeticsDetails?.expiryDate ?? '',
        volume: data.beautyCosmeticsDetails?.volume ?? '',
      }

    case ENUM_PRODUCT_TYPE.BOOKS_STATIONERY:
      return {
        ...DEFAULT_FIELDS,
        author: data.booksStationeryDetails?.author ?? '',
        language: data.booksStationeryDetails?.language?.toString() ?? '',
        pages: data.booksStationeryDetails?.pages ?? 0,
      }

    case ENUM_PRODUCT_TYPE.ELECTRONICS:
      return {
        ...DEFAULT_FIELDS,
        voltage: data.electronicsDetails?.voltage ?? '',
        energyRating: data.electronicsDetails?.energyRating?.toString() ?? '',
      }

    case ENUM_PRODUCT_TYPE.GROCERIES:
      return {
        ...DEFAULT_FIELDS,
        ingredients: data.groceriesDetails?.ingredients ?? [],
        // @ts-ignore
        expiryDate: data.groceriesDetails?.expiryDate,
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
