'use client'

import React from 'react'

import { ENUM_PRODUCT_TYPE } from '@/lib/role'
import { IProduct } from '@/types/type.product'

/* ================= 1. RESULT TYPE DEFINITION ================= */
// UI তে ব্যবহার করার জন্য সব ফিল্ডের টাইপ এখানে ডিফাইন করা হলো
export type ProductAllFieldsResult = {
  /* --- COMMON --- */
  colors: string[]
  sizes: string[]
  material: string
  warranty: string
  weight: string
  dimensions: string
  usageType: string

  /* --- VARIANTS --- */
  ram: string
  rom: string
  sku: string[]
  imeiNumber: string[]

  /* --- MOBILE PHONES --- */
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
  wifi: string
  wirelessCharging: boolean

  /* --- SMART WATCH --- */
  type: string
  os: string
  cellular: boolean
  batteryLife: string
  waterResistance: string
  strapWidth: string

  /* --- CLOTHING --- */
  fit: string
  season: string
  closureType: string
  clotheLength: string

  /* --- SHOES --- */
  soleMaterial: string
  heelHeight: string
  toeShape: string
  outsoleType: string
  insoleMaterial: string
  isWaterproof: boolean
  isSlipResistant: boolean
  gender: string

  /* --- COMPUTER / LAPTOP --- */
  processor: string
  ports: string[]
  storage: string
  screenSize: string
  touchScreen: boolean
  keyboardType: string
  cameraQuality: string
  microphone: string
  buildMaterial: string
  connectivity: string[]
  battery: string

  /* --- BEAUTY --- */
  shades: string[]
  skinType: string[]
  hairType: string[]
  expiryDate: string
  volume: string
  scent: string
  packaging: string
  crueltyFree: boolean
  vegan: boolean

  /* --- BOOKS --- */
  author: string
  translator: string
  publisher: string
  language: string
  pages: number
  genre: string
  isbn: string
  edition: string
  binding: string
  format: string
  publicationDate: string
  stationeryType: string
  inkColor: string
  sheetCount: number
  gsm: number
  rulingType: string
  packSize: number
  printQuality: string

  /* --- ELECTRONICS --- */
  productLine: string
  voltage: string
  amperage: string
  energyRating: string
  isEnergyEfficient: boolean
  originCountry: string
  accessoriesIncluded: string[]
  safetyCertifications: string[]
  releaseDate: string

  /* --- GROCERY --- */
  ingredients: string[]
  nutritionalInfo: string
  allergens: string[]
  organic: boolean
  glutenFree: boolean
  storageInstructions: string
  packagingType: string

  /* --- MEDICINE --- */
  activeIngredients: string[]
  dosage: string
  form: string
  warnings: string
  prescriptionRequired: boolean
  manufacturer: string
  targetAgeGroup: string
  healthCategory: string
  sideEffects: string[]
  batchNumber: string
  approvalAuthority: string

  /* --- FURNITURE --- */
  roomType: string
  furnitureType: string
  furnitureStyle: string
  style: string
  upholstery: string
  weightCapacity: string
  usage: string

  /* --- SPORTS --- */
  sportType: string
  equipmentType: string
  safetyStandards: string
  materialSafety: string

  /* --- TOYS --- */
  toyType: string
  ageGroup: string
  recommendedAge: string
  interactive: boolean
  educational: boolean
  colorOptions: string[]

  /* --- AUTOMOTIVE --- */
  vehicleType: string
  compatibleModels: string[]
  installationType: string
  durability: string
  heatResistant: boolean
  shockproof: boolean
  warrantyMonths: string

  /* --- GADGET --- */
  powerSource: string
  rpmOrSpeed: string
  noiseLevel: string
  chargerIncluded: boolean
  handleMaterial: string
  toolType: string
  safetyRating: string

  /* --- JEWELLERY --- */
  metalType: string
  gemstone: string
  caratWeight: string
  designStyle: string
  occasion: string
  chainLength: string
  engraving: string

  /* --- GARDENING --- */
  rustResistant: boolean
  maintenance: string
  usageArea: string
}

/* ================= 2. DEFAULT VALUES ================= */
const DEFAULT_FIELDS: ProductAllFieldsResult = {
  colors: [] as string[],
  sizes: [] as string[],
  material: '',
  warranty: '',
  weight: '',
  dimensions: '',
  ram: 'N/A',
  rom: 'N/A',
  sku: [],
  imeiNumber: [],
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
  wifi: '',
  wirelessCharging: false,
  type: '',
  os: '',
  cellular: false,
  batteryLife: '',
  waterResistance: '',
  strapWidth: '',
  fit: '',
  season: '',
  closureType: '',
  clotheLength: '',
  soleMaterial: '',
  heelHeight: '',
  toeShape: '',
  outsoleType: '',
  insoleMaterial: '',
  isWaterproof: false,
  isSlipResistant: false,
  gender: '',
  processor: '',
  ports: [],
  storage: '',
  screenSize: '',
  touchScreen: false,
  keyboardType: '',
  cameraQuality: '',
  microphone: '',
  buildMaterial: '',
  connectivity: [],
  battery: '',
  shades: [],
  skinType: [],
  hairType: [],
  expiryDate: '',
  volume: '',
  scent: '',
  packaging: '',
  crueltyFree: false,
  vegan: false,
  author: '',
  translator: '',
  publisher: '',
  language: '',
  pages: 0,
  genre: '',
  isbn: '',
  edition: '',
  binding: '',
  format: '',
  publicationDate: '',
  stationeryType: '',
  inkColor: '',
  sheetCount: 0,
  gsm: 0,
  rulingType: '',
  packSize: 0,
  printQuality: '',
  productLine: '',
  voltage: '',
  amperage: '',
  energyRating: '',
  isEnergyEfficient: false,
  originCountry: '',
  accessoriesIncluded: [],
  safetyCertifications: [],
  releaseDate: '',
  ingredients: [],
  nutritionalInfo: '',
  allergens: [],
  organic: false,
  glutenFree: false,
  storageInstructions: '',
  packagingType: '',
  activeIngredients: [],
  dosage: '',
  form: '',
  warnings: '',
  prescriptionRequired: false,
  manufacturer: '',
  targetAgeGroup: '',
  healthCategory: '',
  sideEffects: [],
  batchNumber: '',
  approvalAuthority: '',
  roomType: '',
  furnitureType: '',
  furnitureStyle: '',
  style: '',
  upholstery: '',
  weightCapacity: '',
  usage: '',
  sportType: '',
  equipmentType: '',
  safetyStandards: '',
  materialSafety: '',
  toyType: '',
  ageGroup: '',
  recommendedAge: '',
  interactive: false,
  educational: false,
  colorOptions: [],
  vehicleType: '',
  compatibleModels: [],
  installationType: '',
  durability: '',
  heatResistant: false,
  shockproof: false,
  warrantyMonths: '',
  powerSource: '',
  rpmOrSpeed: '',
  noiseLevel: '',
  chargerIncluded: false,
  handleMaterial: '',
  toolType: '',
  safetyRating: '',
  metalType: '',
  gemstone: '',
  caratWeight: '',
  designStyle: '',
  occasion: '',
  chainLength: '',
  engraving: '',
  rustResistant: false,
  maintenance: '',
  usageArea: '',
  usageType: '',
}

/* ================= 3. HELPER FUNCTIONS ================= */

// Safe String Converter (Null/Undefined/Enum -> String)
const safeStr = (value: any): string => {
  if (value === null || value === undefined) return ''
  return String(value)
}

// Safe Date Converter
const formatDate = (date?: string | Date | null): string => {
  if (!date) return ''
  if (date instanceof Date) return date.toISOString().split('T')[0]
  return String(date)
}

// Safe JSON Converter
const formatJson = (json: any): string => {
  if (!json) return ''
  if (typeof json === 'string') return json
  try {
    return JSON.stringify(json).replace(/[{}"]/g, ' ').trim()
  } catch (e) {
    return ''
  }
}

/* ================= 4. HOOK IMPLEMENTATION ================= */
export const useProductAllFields = (
  data?: IProduct,
): ProductAllFieldsResult => {
  // Use useMemo to prevent re-creation of the object on every render
  return React.useMemo(() => {
    if (!data) {
      return DEFAULT_FIELDS
    }

    const variants = data.variants ?? []

    const ramDisplay =
      variants.length > 0
        ? [...new Set(variants.map(v => v.ram).filter(Boolean))].join(' / ')
        : 'N/A'

    const romDisplay =
      variants.length > 0
        ? [...new Set(variants.map(v => v.rom).filter(Boolean))].join(' / ')
        : 'N/A'
    
    // Explicitly typing filter results
    const skus = variants.map(v => v.sku).filter((v): v is string => !!v)
    const imeis = variants.map(v => v.imeiNumber).filter((v): v is string => !!v)

    const baseResult = {
      ...DEFAULT_FIELDS,
      ram: ramDisplay,
      rom: romDisplay,
      sku: skus,
      imeiNumber: imeis,
      // Common fields mapping
      weight: safeStr(data.weight),
    }

    // NOTE: safeStr() prevents Errors from Enum or Number.

    switch (data.productType) {
      case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
        return {
          ...baseResult,
          isOfficial: data.mobilePhonesDetails?.isOfficial ?? false,
          realiseDate: safeStr(data.mobilePhonesDetails?.realiseDate),
          operatingSystem: safeStr(data.mobilePhonesDetails?.operatingSystem),
          antutuScore: data.mobilePhonesDetails?.antutuScore ?? 0,
          batteryCapacity: safeStr(data.mobilePhonesDetails?.batteryCapacity),
          bluetooth: safeStr(data.mobilePhonesDetails?.bluetooth),
          bodyMaterial: safeStr(data.mobilePhonesDetails?.bodyMaterial),
          boxContent: data.mobilePhonesDetails?.boxContent ?? [],
          cameraFeatures: safeStr(data.mobilePhonesDetails?.cameraFeatures),
          chargingWatt: safeStr(data.mobilePhonesDetails?.chargingWatt),
          chipset: safeStr(data.mobilePhonesDetails?.chipset),
          colors: data.mobilePhonesDetails?.colors ?? [],
          cpu: safeStr(data.mobilePhonesDetails?.cpu),
          dimensions: safeStr(data.mobilePhonesDetails?.dimensions),
          displaySize: safeStr(data.mobilePhonesDetails?.displaySize),
          displayType: safeStr(data.mobilePhonesDetails?.displayType),
          frontCamera: safeStr(data.mobilePhonesDetails?.frontCamera),
          frontVideoRec: safeStr(data.mobilePhonesDetails?.frontVideoRec),
          gpu: safeStr(data.mobilePhonesDetails?.gpu),
          has3_5mmJack: data.mobilePhonesDetails?.has3_5mmJack ?? false,
          infraredPort: data.mobilePhonesDetails?.infraredPort ?? false,
          ipRating: safeStr(data.mobilePhonesDetails?.ipRating),
          loudspeakerType: safeStr(data.mobilePhonesDetails?.loudspeakerType),
          memoryCardSlot: safeStr(data.mobilePhonesDetails?.memoryCardSlot),
          networkTech: safeStr(data.mobilePhonesDetails?.networkTech),
          nfc: data.mobilePhonesDetails?.nfc ?? false,
          protection: safeStr(data.mobilePhonesDetails?.protection),
          radio: data.mobilePhonesDetails?.radio ?? false,
          rearCamera: safeStr(data.mobilePhonesDetails?.rearCamera),
          refreshRate: safeStr(data.mobilePhonesDetails?.refreshRate),
          resolution: safeStr(data.mobilePhonesDetails?.resolution),
          sensors: data.mobilePhonesDetails?.sensors ?? [],
          simType: safeStr(data.mobilePhonesDetails?.simType),
          status: safeStr(data.mobilePhonesDetails?.status),
          ui: safeStr(data.mobilePhonesDetails?.ui),
          usb: safeStr(data.mobilePhonesDetails?.usb),
          videoRecording: safeStr(data.mobilePhonesDetails?.videoRecording),
          weight: safeStr(data.mobilePhonesDetails?.weight),
          wifi: safeStr(data.mobilePhonesDetails?.wifi),
          wirelessCharging: data.mobilePhonesDetails?.wirelessCharging ?? false,
        }

      case ENUM_PRODUCT_TYPE.SMART_WATCHES:
        return {
          ...baseResult,
          colors: data.smartWatchesDetails?.colors ?? [],
          sizes: data.smartWatchesDetails?.sizes ?? [],
          type: safeStr(data.smartWatchesDetails?.type),
          os: safeStr(data.smartWatchesDetails?.os),
          cellular: data.smartWatchesDetails?.cellular ?? false,
          batteryLife: safeStr(data.smartWatchesDetails?.batteryLife),
          waterResistance: safeStr(data.smartWatchesDetails?.waterResistance),
          strapWidth: safeStr(data.smartWatchesDetails?.strapWidth),
          warranty: safeStr(data.smartWatchesDetails?.warranty),
        }

      case ENUM_PRODUCT_TYPE.CLOTHING:
        return {
          ...baseResult,
          colors: data.clothingDetails?.colors ?? [],
          sizes: data.clothingDetails?.sizes ?? [],
          material: safeStr(data.clothingDetails?.material),
          season: safeStr(data.clothingDetails?.season),
          fit: safeStr(data.clothingDetails?.fit),
          closureType: safeStr(data.clothingDetails?.closureType),
          clotheLength: safeStr(data.clothingDetails?.clotheLength),
        }

      case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
        return {
          ...baseResult,
          colors: data.shoesFootwearDetails?.colors ?? [],
          sizes: data.shoesFootwearDetails?.sizes ?? [],
          material: safeStr(data.shoesFootwearDetails?.material),
          soleMaterial: safeStr(data.shoesFootwearDetails?.soleMaterial),
          heelHeight: safeStr(data.shoesFootwearDetails?.heelHeight),
          toeShape: safeStr(data.shoesFootwearDetails?.toeShape),
          outsoleType: safeStr(data.shoesFootwearDetails?.outsoleType),
          insoleMaterial: safeStr(data.shoesFootwearDetails?.insoleMaterial),
          isWaterproof: data.shoesFootwearDetails?.isWaterproof ?? false,
          isSlipResistant: data.shoesFootwearDetails?.isSlipResistant ?? false,
          gender: safeStr(data.shoesFootwearDetails?.gender),
          season: safeStr(data.shoesFootwearDetails?.season),
          closureType: safeStr(data.shoesFootwearDetails?.closureType),
        }

      case ENUM_PRODUCT_TYPE.COMPUTERS_LAPTOPS:
        return {
          ...baseResult,
          processor: safeStr(data.computerLaptopDetails?.processor), // NOTE: Checking property name carefully
          gpu: safeStr(data.computerLaptopDetails?.gpu),
          ports: data.computerLaptopDetails?.ports ?? [],
          os: safeStr(data.computerLaptopDetails?.os),
          storage: safeStr(data.computerLaptopDetails?.storage),
          screenSize: safeStr(data.computerLaptopDetails?.screenSize),
          battery: safeStr(data.computerLaptopDetails?.battery),
          displayType: safeStr(data.computerLaptopDetails?.displayType),
          refreshRate: safeStr(data.computerLaptopDetails?.refreshRate),
          keyboardType: safeStr(data.computerLaptopDetails?.keyboardType),
          touchScreen: data.computerLaptopDetails?.touchScreen ?? false,
          weight: safeStr(data.computerLaptopDetails?.weight),
          dimensions: formatJson(data.computerLaptopDetails?.dimensions),
          cameraQuality: safeStr(data.computerLaptopDetails?.cameraQuality),
          microphone: safeStr(data.computerLaptopDetails?.microphone),
          buildMaterial: safeStr(data.computerLaptopDetails?.buildMaterial),
        }

      case ENUM_PRODUCT_TYPE.BEAUTY_COSMETICS:
        return {
          ...baseResult,
          shades: [], // Complex object handling skipped
          skinType: [],
          hairType: [],
          expiryDate: formatDate(data.beautyCosmeticsDetails?.expiryDate),
          volume: safeStr(data.beautyCosmeticsDetails?.volume),
          scent: safeStr(data.beautyCosmeticsDetails?.scent),
          packaging: safeStr(data.beautyCosmeticsDetails?.packaging),
          crueltyFree: data.beautyCosmeticsDetails?.crueltyFree ?? false,
          vegan: data.beautyCosmeticsDetails?.vegan ?? false,
          productLine: safeStr(data.beautyCosmeticsDetails?.productLine),
          ingredients: [],
        }

      case ENUM_PRODUCT_TYPE.BOOKS_STATIONERY:
        return {
          ...baseResult,
          author: safeStr(data.booksStationeryDetails?.author),
          translator: safeStr(data.booksStationeryDetails?.translator),
          publisher: safeStr(data.booksStationeryDetails?.publisher),
          language: safeStr(data.booksStationeryDetails?.language),
          pages: data.booksStationeryDetails?.pages ?? 0,
          genre: safeStr(data.booksStationeryDetails?.genre),
          isbn: safeStr(data.booksStationeryDetails?.isbn),
          edition: safeStr(data.booksStationeryDetails?.edition),
          binding: safeStr(data.booksStationeryDetails?.binding),
          format: safeStr(data.booksStationeryDetails?.format),
          publicationDate: safeStr(data.booksStationeryDetails?.publicationDate),
          stationeryType: safeStr(data.booksStationeryDetails?.stationeryType),
          material: safeStr(data.booksStationeryDetails?.material),
          inkColor: safeStr(data.booksStationeryDetails?.inkColor),
          sheetCount: data.booksStationeryDetails?.sheetCount ?? 0,
          gsm: data.booksStationeryDetails?.gsm ?? 0,
          rulingType: safeStr(data.booksStationeryDetails?.rulingType),
          packSize: data.booksStationeryDetails?.packSize ?? 0,
          printQuality: safeStr(data.booksStationeryDetails?.printQuality),
        }

      case ENUM_PRODUCT_TYPE.ELECTRONICS:
        return {
          ...baseResult,
          productLine: safeStr(data.electronicsDetails?.productLine),
          voltage: safeStr(data.electronicsDetails?.voltage),
          amperage: safeStr(data.electronicsDetails?.amperage),
          powerSource: safeStr(data.electronicsDetails?.powerSource),
          energyRating: safeStr(data.electronicsDetails?.energyRating),
          isEnergyEfficient: !!(data.electronicsDetails?.isEnergyEfficient ?? false),
          material: safeStr((data.electronicsDetails as any)?.material),
          weight: safeStr(data.electronicsDetails?.weight),
          dimensions: formatJson(data.electronicsDetails?.dimensions),
          originCountry: safeStr(data.electronicsDetails?.originCountry),
          accessoriesIncluded: data.electronicsDetails?.accessoriesIncluded ?? [],
          safetyCertifications: data.electronicsDetails?.safetyCertifications ?? [],
          releaseDate: safeStr(data.electronicsDetails?.releaseDate),
        }

      case ENUM_PRODUCT_TYPE.GROCERIES:
        return {
          ...baseResult,
          productLine: safeStr(data.groceriesDetails?.productLine),
          ingredients: data.groceriesDetails?.ingredients ?? [],
          nutritionalInfo: formatJson(data.groceriesDetails?.nutritionalInfo),
          allergens: data.groceriesDetails?.allergens ?? [],
          organic: data.groceriesDetails?.organic ?? false,
          glutenFree: data.groceriesDetails?.glutenFree ?? false,
          vegan: data.groceriesDetails?.vegan ?? false,
          expiryDate: safeStr(data.groceriesDetails?.expiryDate),
          storageInstructions: safeStr(data.groceriesDetails?.storageInstructions),
          packagingType: safeStr(data.groceriesDetails?.packagingType),
          weight: safeStr(data.groceriesDetails?.weight),
        }

      case ENUM_PRODUCT_TYPE.MEDICINE_PHARMACY:
        return {
          ...baseResult,
          activeIngredients: data.medicinePharmacyDetails?.activeIngredients ?? [],
          dosage: safeStr(data.medicinePharmacyDetails?.dosage),
          form: safeStr(data.medicinePharmacyDetails?.form),
          expiryDate: safeStr(data.medicinePharmacyDetails?.expirationDate),
          warnings: safeStr(data.medicinePharmacyDetails?.warnings),
          prescriptionRequired: data.medicinePharmacyDetails?.prescriptionRequired ?? false,
          manufacturer: safeStr(data.medicinePharmacyDetails?.manufacturer),
          targetAgeGroup: safeStr(data.medicinePharmacyDetails?.targetAgeGroup),
          healthCategory: safeStr(data.medicinePharmacyDetails?.healthCategory),
          sideEffects: data.medicinePharmacyDetails?.sideEffects ?? [],
          batchNumber: safeStr(data.medicinePharmacyDetails?.batchNumber),
          approvalAuthority: safeStr(data.medicinePharmacyDetails?.approvalAuthority),
          volume: safeStr(data.medicinePharmacyDetails?.volume),
        }

      case ENUM_PRODUCT_TYPE.FURNITURE:
        return {
          ...baseResult,
          colors: data.furnitureDetails?.colors ?? [],
          roomType: safeStr(data.furnitureDetails?.roomType),
          furnitureType: safeStr(data.furnitureDetails?.furnitureType),
          furnitureStyle: safeStr(data.furnitureDetails?.furnitureStyle),
          style: safeStr(data.furnitureDetails?.style),
          upholstery: safeStr(data.furnitureDetails?.upholstery),
          weightCapacity: safeStr(data.furnitureDetails?.weightCapacity),
          material: safeStr(data.furnitureDetails?.materialType),
          dimensions: safeStr(data.furnitureDetails?.dimensions),
          weight: safeStr(data.furnitureDetails?.weight),
          sizes: data.furnitureDetails?.sizes ? [data.furnitureDetails.sizes] : [],
          usage: safeStr(data.furnitureDetails?.usage),
        }

      case ENUM_PRODUCT_TYPE.SPORTS_FITNESS:
        return {
          ...baseResult,
          sportType: safeStr(data.sportsFitnessDetails?.sportType),
          equipmentType: safeStr(data.sportsFitnessDetails?.equipmentType),
          safetyStandards: safeStr(data.sportsFitnessDetails?.safetyStandards),
          materialSafety: safeStr(data.sportsFitnessDetails?.materialSafety),
        }

      case ENUM_PRODUCT_TYPE.TOYS_GAMES:
        return {
          ...baseResult,
          toyType: safeStr(data.toysGamesDetails?.toyType),
          ageGroup: safeStr(data.toysGamesDetails?.ageGroup),
          recommendedAge: safeStr(data.toysGamesDetails?.recommendedAge),
          interactive: data.toysGamesDetails?.interactive ?? false,
          educational: data.toysGamesDetails?.educational ?? false,
          colorOptions: data.toysGamesDetails?.colorOptions ?? [],
          safetyStandards: safeStr(data.toysGamesDetails?.safetyStandards),
          material: safeStr(data.toysGamesDetails?.material),
        }

      case ENUM_PRODUCT_TYPE.AUTOMOTIVE_ACCESSORIES:
        return {
          ...baseResult,
          vehicleType: safeStr(data.automotiveAccessoriesDetails?.vehicleType),
          compatibleModels: data.automotiveAccessoriesDetails?.compatibleModels ?? [],
          material: safeStr(data.automotiveAccessoriesDetails?.material),
          installationType: safeStr(data.automotiveAccessoriesDetails?.installationType),
          durability: safeStr(data.automotiveAccessoriesDetails?.durability),
          waterResistance: data.automotiveAccessoriesDetails?.waterproof ? 'Yes' : 'No',
          heatResistant: data.automotiveAccessoriesDetails?.heatResistant ?? false,
          shockproof: data.automotiveAccessoriesDetails?.shockproof ?? false,
          warrantyMonths: safeStr(data.automotiveAccessoriesDetails?.warrantyMonths),
          originCountry: safeStr(data.automotiveAccessoriesDetails?.originCountry),
          dimensions: formatJson(data.automotiveAccessoriesDetails?.dimensions),
          weight: safeStr(data.automotiveAccessoriesDetails?.weight),
        }

      case ENUM_PRODUCT_TYPE.GADGET_TOOLS:
        return {
          ...baseResult,
          toolType: safeStr(data.gadgetToolsDetails?.toolType),
          powerSource: safeStr(data.gadgetToolsDetails?.powerSource),
          voltage: safeStr(data.gadgetToolsDetails?.voltage),
          amperage: safeStr(data.gadgetToolsDetails?.amperage),
          material: safeStr(data.gadgetToolsDetails?.material),
          durability: safeStr(data.gadgetToolsDetails?.durability),
          usageArea: safeStr(data.gadgetToolsDetails?.usageArea),
          safetyRating: safeStr(data.gadgetToolsDetails?.safetyRating),
          warranty: safeStr(data.gadgetToolsDetails?.warranty),
          weight: safeStr(data.gadgetToolsDetails?.weight),
          dimensions: formatJson(data.gadgetToolsDetails?.dimensions),
          noiseLevel: safeStr(data.gadgetToolsDetails?.noiseLevel),
          rpmOrSpeed: safeStr(data.gadgetToolsDetails?.rpmOrSpeed),
          batteryCapacity: safeStr(data.gadgetToolsDetails?.batteryCapacity),
          chargerIncluded: data.gadgetToolsDetails?.chargerIncluded ?? false,
          isWaterproof: data.gadgetToolsDetails?.waterproof ?? false, 
          shockproof: data.gadgetToolsDetails?.shockproof ?? false,
          handleMaterial: safeStr(data.gadgetToolsDetails?.handleMaterial),
          maintenance: safeStr(data.gadgetToolsDetails?.maintenance),
        }

      case ENUM_PRODUCT_TYPE.GARDENING_TOOLS:
        return {
          ...baseResult,
          toolType: safeStr(data.gardeningToolsDetails?.toolType),
          material: safeStr(data.gardeningToolsDetails?.material),
          handleMaterial: safeStr(data.gardeningToolsDetails?.handleMaterial),
          powerSource: safeStr(data.gardeningToolsDetails?.powerSource),
          weight: safeStr(data.gardeningToolsDetails?.weight),
          dimensions: formatJson(data.gardeningToolsDetails?.dimensions),
          usageArea: safeStr(data.gardeningToolsDetails?.usageArea),
          isWaterproof: data.gardeningToolsDetails?.waterproof ?? false,
          rustResistant: data.gardeningToolsDetails?.rustResistant ?? false,
          maintenance: safeStr(data.gardeningToolsDetails?.maintenance),
        }

      case ENUM_PRODUCT_TYPE.HEALTH_PERSONAL_CARE:
        return {
          ...baseResult,
          productLine: safeStr(data.healthPersonalCareDetails?.productLine),
          usageType: safeStr(data.healthPersonalCareDetails?.usageType),
          activeIngredients: data.healthPersonalCareDetails?.activeIngredients ?? [],
          ingredients: data.healthPersonalCareDetails?.ingredients ?? [],
          form: safeStr(data.healthPersonalCareDetails?.dosageForm),
          volume: safeStr(data.healthPersonalCareDetails?.volume),
          expiryDate: safeStr(data.healthPersonalCareDetails?.expiryDate),
          warnings: safeStr(data.healthPersonalCareDetails?.warnings),
          prescriptionRequired: data.healthPersonalCareDetails?.prescriptionRequired ?? false,
          manufacturer: safeStr(data.healthPersonalCareDetails?.manufacturer),
          storageInstructions: safeStr(data.healthPersonalCareDetails?.storageInstructions),
          targetAgeGroup: safeStr(data.healthPersonalCareDetails?.targetAgeGroup),
          healthCategory: safeStr(data.healthPersonalCareDetails?.healthCategory),
          sideEffects: data.healthPersonalCareDetails?.sideEffects ?? [],
        }

      case ENUM_PRODUCT_TYPE.JEWELLERY:
        return {
          ...baseResult,
          type: safeStr(data.jewelleryDetails?.type),
          metalType: safeStr(data.jewelleryDetails?.metalType),
          gemstone: safeStr(data.jewelleryDetails?.gemstone),
          caratWeight: safeStr(data.jewelleryDetails?.caratWeight),
          designStyle: safeStr(data.jewelleryDetails?.designStyle),
          occasion: safeStr(data.jewelleryDetails?.occasion),
          chainLength: safeStr(data.jewelleryDetails?.chainLength),
          engraving: safeStr(data.jewelleryDetails?.engraving),
          colors: data.jewelleryDetails?.colors ?? [],
        }
      
      default:
        return baseResult
    }
  }, [data])
}
