'use client'

import {
  ProductAllFieldsResult,
  useProductAllFields,
} from '@/hooks/useProductVariantFields'
import { ENUM_PRODUCT_TYPE } from '@/lib/role'
import { IProduct } from '@/types/type.product'
import { useMemo } from 'react'

export type SpecificationRow = {
  key: string
  attribute: string
  value: string
}

type SpecBuilder = (
  push: (label: string, value?: any) => void,
  fields: ProductAllFieldsResult,
) => void

/* =========================================
   HELPER: PUSH FUNCTION GENERATOR
========================================= */
const createPusher = (specs: SpecificationRow[]) => {
  return (label: string, value?: any) => {
    if (
      value === undefined ||
      value === null ||
      value === '' ||
      (Array.isArray(value) && value.length === 0)
    ) {
      return
    }

    // Boolean handling
    if (typeof value === 'boolean') {
      specs.push({
        key: `${specs.length + 1}`,
        attribute: label,
        value: value ? 'Yes' : 'No',
      })
      return
    }

    // Array handling
    if (Array.isArray(value)) {
      specs.push({
        key: `${specs.length + 1}`,
        attribute: label,
        value: value.join(', '),
      })
      return
    }

    // Default handling
    specs.push({
      key: `${specs.length + 1}`,
      attribute: label,
      value: String(value),
    })
  }
}

/* =========================================
   STRATEGY: SPECIFICATION BUILDERS
========================================= */

const buildSmartWatch: SpecBuilder = (push, fields) => {
  push('Type', fields.type)
  push('Operating System', fields.os)
  push('Colors', fields.colors)
  push('Sizes', fields.sizes)
  push('Battery Life', fields.batteryLife ? `${fields.batteryLife} hrs` : null)
  push('Water Resistance', fields.waterResistance)
  push('Strap Width', fields.strapWidth)
  push('Cellular', fields.cellular)
}

const buildClothing: SpecBuilder = (push, fields) => {
  push('Type', fields.type)
  push('Material', fields.material)
  push('Season', fields.season)
  push('Fit', fields.fit)
  push('Colors', fields.colors)
  push('Sizes', fields.sizes)
  push('Closure Type', fields.closureType)
  push('Length', fields.clotheLength)
}

const buildShoes: SpecBuilder = (push, fields) => {
  push('Material', fields.material)
  push('Sole Material', fields.soleMaterial)
  push('Insole Material', fields.insoleMaterial)
  push('Outsole Type', fields.outsoleType)
  push('Toe Shape', fields.toeShape)
  push('Heel Height', fields.heelHeight)
  push('Closure Type', fields.closureType)
  push('Gender', fields.gender)
  push('Season', fields.season)
  push('Colors', fields.colors)
  push('Sizes', fields.sizes)
  push('Waterproof', fields.isWaterproof)
  push('Slip Resistant', fields.isSlipResistant)
}

const buildMobile: SpecBuilder = (push, fields) => {
  // General
  push('Status', fields.status)
  push('Release Date', fields.realiseDate || fields.releaseDate)
  push('Official Warranty', fields.isOfficial)
  // Body
  push('Dimensions', fields.dimensions)
  push('Weight', fields.weight)
  push('Build Material', fields.bodyMaterial)
  push('SIM Type', fields.simType)
  push('IP Rating', fields.ipRating)
  push('Colors', fields.colors)
  // Display
  push('Display Type', fields.displayType)
  push('Display Size', fields.displaySize)
  push('Resolution', fields.resolution)
  push('Refresh Rate', fields.refreshRate)
  push('Protection', fields.protection)
  // Platform
  push('OS', fields.operatingSystem)
  push('UI', fields.ui)
  push('Chipset', fields.chipset)
  push('CPU', fields.cpu)
  push('GPU', fields.gpu)
  push('RAM', fields.ram)
  push('Storage', fields.rom || fields.memoryCardSlot)
  push('Card Slot', fields.memoryCardSlot)
  push('AnTuTu Score', fields.antutuScore)
  // Camera
  push('Rear Camera', fields.rearCamera)
  push('Camera Features', fields.cameraFeatures)
  push('Video Recording', fields.videoRecording)
  push('Front Camera', fields.frontCamera)
  push('Front Video Rec', fields.frontVideoRec)
  // Sound & Connectivity
  push('Loudspeaker', fields.loudspeakerType)
  push('3.5mm Jack', fields.has3_5mmJack)
  push('Network', fields.networkTech)
  push('WiFi', fields.wifi)
  push('Bluetooth', fields.bluetooth)
  push('NFC', fields.nfc)
  push('Infrared Port', fields.infraredPort)
  push('Radio', fields.radio)
  push('USB', fields.usb)
  // Battery
  push('Battery Capacity', fields.batteryCapacity)
  push('Charging', fields.chargingWatt)
  push('Wireless Charging', fields.wirelessCharging)
  // Sensors
  push('Sensors', fields.sensors)
  push('Box Content', fields.boxContent)
}

const buildComputer: SpecBuilder = (push, fields) => {
  push('Processor', fields.processor)
  push('RAM', fields.ram)
  push('Storage', fields.storage)
  push('GPU', fields.gpu)
  push('OS', fields.os)
  push('Display Type', fields.displayType)
  push('Screen Size', fields.screenSize)
  push('Refresh Rate', fields.refreshRate)
  push('Touch Screen', fields.touchScreen)
  push('Ports', fields.ports)
  push('Battery', fields.battery)
  push('Keyboard Type', fields.keyboardType)
  push('Camera Quality', fields.cameraQuality)
  push('Microphone', fields.microphone)
  push('Connectivity', fields.connectivity)
  push('Build Material', fields.buildMaterial)
  push('Weight', fields.weight)
  push('Dimensions', fields.dimensions)
}

const buildGardening: SpecBuilder = (push, fields) => {
  push('Tool Type', fields.toolType)
  push('Material', fields.material)
  push('Handle Material', fields.handleMaterial)
  push('Power Source', fields.powerSource)
  push('Usage Area', fields.usageArea)
  push('Weight', fields.weight)
  push('Dimensions', fields.dimensions)
  push('Waterproof', fields.isWaterproof)
  push('Rust Resistant', fields.rustResistant)
  push('Maintenance', fields.maintenance)
}

const buildAutomotive: SpecBuilder = (push, fields) => {
  push('Vehicle Type', fields.vehicleType)
  push('Compatible Models', fields.compatibleModels)
  push('Material', fields.material)
  push('Color', fields.colors)
  push('Installation Type', fields.installationType)
  push('Durability', fields.durability)
  push('Waterproof', fields.isWaterproof) // Corrected from waterproof
  push('Heat Resistant', fields.heatResistant)
  push('Shockproof', fields.shockproof)
  push('Warranty (Months)', fields.warrantyMonths)
  push('Origin Country', fields.originCountry)
}

const buildGadgets: SpecBuilder = (push, fields) => {
  push('Tool Type', fields.toolType)
  push('Power Source', fields.powerSource)
  push('Voltage', fields.voltage)
  push('Amperage', fields.amperage)
  push('Battery Capacity', fields.batteryCapacity)
  push('RPM / Speed', fields.rpmOrSpeed)
  push('Noise Level', fields.noiseLevel)
  push('Material', fields.material)
  push('Handle Material', fields.handleMaterial)
  push('Safety Rating', fields.safetyRating)
  push('Charger Included', fields.chargerIncluded)
  push('Waterproof', fields.isWaterproof) // Corrected from waterproof
  push('Shockproof', fields.shockproof)
}

const buildElectronics: SpecBuilder = (push, fields) => {
  push('Product Line', fields.productLine)
  push('Power Source', fields.powerSource)
  push('Voltage', fields.voltage)
  push('Energy Rating', fields.energyRating)
  push('Energy Efficient', fields.isEnergyEfficient)
  push('Material', fields.material)
  push('Origin Country', fields.originCountry)
  push('Release Date', fields.releaseDate)
  push('Accessories Included', fields.accessoriesIncluded)
  push('Safety Certifications', fields.safetyCertifications)
}

const buildGroceries: SpecBuilder = (push, fields) => {
  push('Product Line', fields.productLine)
  push('Ingredients', fields.ingredients)
  push('Nutritional Info', fields.nutritionalInfo)
  push('Allergens', fields.allergens)
  push('Organic', fields.organic)
  push('Gluten Free', fields.glutenFree)
  push('Vegan', fields.vegan)
  push('Expiry Date', fields.expiryDate)
  push('Storage Instructions', fields.storageInstructions)
  push('Packaging Type', fields.packagingType)
}

const buildMedicine: SpecBuilder = (push, fields) => {
  push('Active Ingredients', fields.activeIngredients)
  push('Dosage', fields.dosage)
  push('Form', fields.form)
  push('Volume', fields.volume)
  push('Target Age Group', fields.targetAgeGroup)
  push('Health Category', fields.healthCategory)
  push('Side Effects', fields.sideEffects)
  push('Manufacturer', fields.manufacturer)
  push('Prescription Required', fields.prescriptionRequired)
  push('Approval Authority', fields.approvalAuthority)
  push('Batch Number', fields.batchNumber)
  push('Expiry Date', fields.expiryDate)
  push('Warnings', fields.warnings)
}

const buildHealth: SpecBuilder = (push, fields) => {
  push('Usage Type', fields.usageType)
  push('Active Ingredients', fields.activeIngredients)
  push('Ingredients', fields.ingredients)
  push('Form', fields.form)
  push('Target Age Group', fields.targetAgeGroup)
  push('Health Category', fields.healthCategory)
  push('Volume', fields.volume)
  push('Expiry Date', fields.expiryDate)
  push('Storage Temperature', fields.storageInstructions) // storageTemperature not in Result, mapped to storageInstructions if needed or removed
  push('Prescription Required', fields.prescriptionRequired)
}

const buildBooks: SpecBuilder = (push, fields) => {
  // Book Fields
  push('Author', fields.author)
  push('Translator', fields.translator)
  push('Publisher', fields.publisher)
  push('Language', fields.language)
  push('Genre', fields.genre)
  push('ISBN', fields.isbn)
  push('Pages', fields.pages)
  push('Edition', fields.edition)
  push('Binding', fields.binding)
  push('Format', fields.format)
  push('Print Quality', fields.printQuality)
  push('Publication Date', fields.publicationDate)
  // Stationery Fields
  push('Stationery Type', fields.stationeryType)
  push('Material', fields.material)
  push('Ink Color', fields.inkColor)
  push('Sheet Count', fields.sheetCount)
  push('GSM', fields.gsm)
  push('Ruling Type', fields.rulingType)
  push('Pack Size', fields.packSize)
}

const buildBeauty: SpecBuilder = (push, fields) => {
  push('Product Line', fields.productLine)
  push('Skin Type', fields.skinType)
  push('Hair Type', fields.hairType)
  push('Shades', fields.shades)
  push('Scent', fields.scent)
  push('Ingredients', fields.ingredients)
  push('Volume', fields.volume)
  push('Packaging', fields.packaging)
  push('Cruelty Free', fields.crueltyFree)
  push('Vegan', fields.vegan)
  push('Expiry Date', fields.expiryDate)
}

const buildJewellery: SpecBuilder = (push, fields) => {
  push('Type', fields.type)
  push('Metal Type', fields.metalType)
  push('Gemstone', fields.gemstone)
  push('Carat Weight', fields.caratWeight)
  push('Design Style', fields.designStyle)
  push('Occasion', fields.occasion)
  push('Chain Length', fields.chainLength)
  push('Engraving Available', fields.engraving)
  push('Colors', fields.colors)
}

const buildFurniture: SpecBuilder = (push, fields) => {
  push('Furniture Type', fields.furnitureType)
  push('Style', fields.style || fields.furnitureStyle)
  push('Room Type', fields.roomType)
  push('Material', fields.material)
  push('Upholstery', fields.upholstery)
  push('Weight Capacity', fields.weightCapacity)
  push('Dimensions', fields.dimensions)
  push('Weight', fields.weight)
  push('Colors', fields.colors)
  push('Sizes', fields.sizes)
  push('Usage', fields.usage)
}

const buildSports: SpecBuilder = (push, fields) => {
  push('Sport Type', fields.sportType)
  push('Equipment Type', fields.equipmentType)
  push('Safety Standards', fields.safetyStandards)
  push('Material Safety', fields.materialSafety)
}

const buildToys: SpecBuilder = (push, fields) => {
  push('Toy Type', fields.toyType)
  push('Age Group', fields.ageGroup)
  push('Recommended Age', fields.recommendedAge)
  push('Material', fields.material)
  push('Safety Standards', fields.safetyStandards)
  push('Interactive', fields.interactive)
  push('Educational', fields.educational)
  push('Colors', fields.colorOptions)
}

const STRATEGIES: Record<ENUM_PRODUCT_TYPE, SpecBuilder> = {
  [ENUM_PRODUCT_TYPE.SMART_WATCHES]: buildSmartWatch,
  [ENUM_PRODUCT_TYPE.CLOTHING]: buildClothing,
  [ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR]: buildShoes,
  [ENUM_PRODUCT_TYPE.MOBILE_PHONES]: buildMobile,
  [ENUM_PRODUCT_TYPE.COMPUTERS_LAPTOPS]: buildComputer,
  [ENUM_PRODUCT_TYPE.GARDENING_TOOLS]: buildGardening,
  [ENUM_PRODUCT_TYPE.AUTOMOTIVE_ACCESSORIES]: buildAutomotive,
  [ENUM_PRODUCT_TYPE.GADGET_TOOLS]: buildGadgets,
  [ENUM_PRODUCT_TYPE.ELECTRONICS]: buildElectronics,
  [ENUM_PRODUCT_TYPE.GROCERIES]: buildGroceries,
  [ENUM_PRODUCT_TYPE.MEDICINE_PHARMACY]: buildMedicine,
  [ENUM_PRODUCT_TYPE.HEALTH_PERSONAL_CARE]: buildHealth,
  [ENUM_PRODUCT_TYPE.BOOKS_STATIONERY]: buildBooks,
  [ENUM_PRODUCT_TYPE.BEAUTY_COSMETICS]: buildBeauty,
  [ENUM_PRODUCT_TYPE.JEWELLERY]: buildJewellery,
  [ENUM_PRODUCT_TYPE.FURNITURE]: buildFurniture,
  [ENUM_PRODUCT_TYPE.SPORTS_FITNESS]: buildSports,
  [ENUM_PRODUCT_TYPE.TOYS_GAMES]: buildToys,
}

/* =========================================
   MAIN HOOK
========================================= */
export const useBuildSpecifications = (
  product: IProduct,
): SpecificationRow[] => {
  // Memoized hook call
  const fields = useProductAllFields(product)

  return useMemo(() => {
    if (!product) return []
    
    // Safety check if hook returns placeholder or processing failed
    // (fields object should always represent "all fields" with default values)

    const specs: SpecificationRow[] = []
    const push = createPusher(specs)

    // Common Fields
    push('Brand', product.brand)
    push('Model', product.model)
    push('SKU', product.sku)
    push('Warranty', product.warranty || fields.warranty)
    push('Material', product.material || fields.material)

    // Strategy Execution
    const builder = STRATEGIES[product.productType as ENUM_PRODUCT_TYPE]
    if (builder) {
      builder(push, fields)
    } else {
      // Default fallback
      push('Dimensions', fields.dimensions)
      push('Weight', fields.weight)
    }

    return specs
  }, [product, fields])
}
