// productSpecifications.ts
'use client'

import { useProductAllFields } from '@/hooks/useProductVariantFields'
import { ENUM_PRODUCT_TYPE } from '@/lib/role' // তোমার প্রোজেক্ট এর সঠিক পাথ অনুযায়ী
import { IProduct } from '@/types/type.product'
import { useMemo } from 'react'

type SpecificationRow = {
  key: string
  attribute: string
  value: string
}

export const useBuildSpecifications = (
  product: IProduct,
): SpecificationRow[] => {
  // হুক থেকে সব ডাটা নিয়ে আসা হচ্ছে (ধরে নিচ্ছি এই হুক সব ডিটেইলস অবজেক্ট মার্জ করে রিটার্ন করে)
  const fields = useProductAllFields(product)

  return useMemo(() => {
    const specs: SpecificationRow[] = []

    // Helper function to add row if value exists
    const push = (label: string, value?: any) => {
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

      // Default handling
      specs.push({
        key: `${specs.length + 1}`,
        attribute: label,
        value: Array.isArray(value) ? value.join(', ') : String(value),
      })
    }

    /* =========================================
       COMMON FIELDS (সবার জন্য প্রযোজ্য)
    ========================================= */
    push('Brand', product.brand)
    push('Model', product.model)
    push('SKU', product.sku)
    push('Warranty', product.warranty || fields.warranty)
    push('Material', product.material) // Main table material if specific not found

    /* =========================================
       CATEGORY SPECIFIC FIELDS
    ========================================= */
    switch (product.productType) {
      // 1. SMART WATCHES
      case ENUM_PRODUCT_TYPE.SMART_WATCHES:
        push('Type', fields.type)
        push('Operating System', fields.os)
        push('Colors', fields.colors)
        push('Sizes', fields.sizes)
        push(
          'Battery Life',
          fields.batteryLife ? `${fields.batteryLife} hrs` : null,
        )
        push('Water Resistance', fields.waterResistance)
        push('Strap Width', fields.strapWidth)
        push('Cellular', fields.cellular)
        break

      // 2. CLOTHING
      case ENUM_PRODUCT_TYPE.CLOTHING:
        push('Type', fields.type)
        push('Material', fields.material)
        push('Season', fields.season)
        push('Fit', fields.fit)
        push('Colors', fields.colors)
        push('Sizes', fields.sizes)
        push('Closure Type', fields.closureType)
        push('Length', fields.clotheLength)
        break

      // 3. SHOES & FOOTWEAR
      case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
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
        break

      // 4. MOBILE PHONES (তোমার কোড ঠিক ছিল, শুধু একটু সাজিয়ে দিয়েছি)
      case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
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
        push('RAM', fields.ram) // Fixed
        push('Storage', fields.rom || fields.memoryCardSlot) // Adjusted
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
        break

      // 5. COMPUTERS & LAPTOPS (আগের ভুল ফিক্সড)
      case ENUM_PRODUCT_TYPE.COMPUTERS_LAPTOPS:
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
        push('Connectivity', fields.connectivity) // Assuming array
        push('Build Material', fields.buildMaterial)
        push('Weight', fields.weight)
        push('Dimensions', fields.dimensions)
        break

      // 6. GARDENING TOOLS
      case ENUM_PRODUCT_TYPE.GARDENING_TOOLS:
        push('Tool Type', fields.toolType)
        push('Material', fields.material)
        push('Handle Material', fields.handleMaterial)
        push('Power Source', fields.powerSource)
        push('Usage Area', fields.usageArea)
        push('Durability', fields.durability)
        push('Weight', fields.weight)
        push('Dimensions', fields.dimensions)
        push('Waterproof', fields.waterproof)
        push('Rust Resistant', fields.rustResistant)
        push('Maintenance', fields.maintenance)
        break

      // 7. AUTOMOTIVE ACCESSORIES
      case ENUM_PRODUCT_TYPE.AUTOMOTIVE_ACCESSORIES:
        push('Vehicle Type', fields.vehicleType)
        push('Compatible Models', fields.compatibleModels)
        push('Material', fields.material)
        push('Color', fields.color)
        push('Installation Type', fields.installationType)
        push('Durability', fields.durability)
        push('Waterproof', fields.waterproof)
        push('Heat Resistant', fields.heatResistant)
        push('Shockproof', fields.shockproof)
        push('Warranty (Months)', fields.warrantyMonths)
        push('Origin Country', fields.originCountry)
        break

      // 8. GADGETS
      case ENUM_PRODUCT_TYPE.GADGET_TOOLS:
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
        push('Waterproof', fields.waterproof)
        push('Shockproof', fields.shockproof)
        break

      // 9. ELECTRONICS
      case ENUM_PRODUCT_TYPE.ELECTRONICS:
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
        break

      // 10. GROCERIES
      case ENUM_PRODUCT_TYPE.GROCERIES:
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
        break

      // 11. MEDICINE & PHARMACY
      case ENUM_PRODUCT_TYPE.MEDICINE_PHARMACY:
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
        push('Expiry Date', fields.expirationDate)
        push('Warnings', fields.warnings)
        break

      // 12. HEALTH & PERSONAL CARE
      case ENUM_PRODUCT_TYPE.HEALTH_PERSONAL_CARE:
        push('Usage Type', fields.usageType)
        push('Active Ingredients', fields.activeIngredients)
        push('Ingredients', fields.ingredients)
        push('Form', fields.dosageForm)
        push('Target Age Group', fields.targetAgeGroup)
        push('Health Category', fields.healthCategory)
        push('Volume', fields.volume)
        push('Expiry Date', fields.expiryDate)
        push('Storage Temperature', fields.storageTemperature)
        push('Prescription Required', fields.prescriptionRequired)
        break

      // 13. BOOKS & STATIONERY
      case ENUM_PRODUCT_TYPE.BOOKS_STATIONERY:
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
        break

      // 14. BEAUTY & COSMETICS
      case ENUM_PRODUCT_TYPE.BEAUTY_COSMETICS:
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
        break

      // 15. JEWELLERY
      case ENUM_PRODUCT_TYPE.JEWELLERY:
        push('Type', fields.type)
        push('Metal Type', fields.metalType)
        push('Gemstone', fields.gemstone)
        push('Carat Weight', fields.caratWeight)
        push('Design Style', fields.designStyle)
        push('Occasion', fields.occasion)
        push('Chain Length', fields.chainLength)
        push('Engraving Available', fields.engraving)
        push('Colors', fields.colors)
        break

      // 16. FURNITURE
      case ENUM_PRODUCT_TYPE.FURNITURE:
        push('Furniture Type', fields.furnitureType)
        push('Style', fields.style || fields.furnitureStyle)
        push('Room Type', fields.roomType)
        push('Material', fields.materialType)
        push('Upholstery', fields.upholstery)
        push('Weight Capacity', fields.weightCapacity)
        push('Dimensions', fields.dimensions)
        push('Weight', fields.weight)
        push('Colors', fields.colors)
        push('Sizes', fields.sizes)
        push('Usage', fields.usage)
        break

      // 17. SPORTS & FITNESS
      case ENUM_PRODUCT_TYPE.SPORTS_FITNESS:
        push('Sport Type', fields.sportType)
        push('Equipment Type', fields.equipmentType)
        push('Safety Standards', fields.safetyStandards)
        push('Material Safety', fields.materialSafety)
        break

      // 18. TOYS & GAMES
      case ENUM_PRODUCT_TYPE.TOYS_GAMES:
        push('Toy Type', fields.toyType)
        push('Age Group', fields.ageGroup)
        push('Recommended Age', fields.recommendedAge)
        push('Material', fields.material)
        push('Safety Standards', fields.safetyStandards)
        push('Interactive', fields.interactive)
        push('Educational', fields.educational)
        push('Colors', fields.colorOptions)
        break

      default:
        // Default fallback if any general fields exist
        push('Dimensions', fields.dimensions)
        push('Weight', fields.weight)
        break
    }

    return specs
  }, [product, fields])
}
