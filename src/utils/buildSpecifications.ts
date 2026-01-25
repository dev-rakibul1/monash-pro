'use client'

import { useProductAllFields } from '@/hooks/useProductVariantFields'
import { ENUM_PRODUCT_TYPE } from '@/lib/role'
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
  // হুক কল করা এখন ভ্যালিড কারণ এটি একটি Custom Hook
  const fields = useProductAllFields(product)

  return useMemo(() => {
    const specs: SpecificationRow[] = []

    const push = (label: string, value?: any) => {
      if (
        value === undefined ||
        value === null ||
        value === '' ||
        (Array.isArray(value) && value.length === 0)
      ) {
        return
      }

      specs.push({
        key: `${specs.length + 1}`,
        attribute: label,
        value: Array.isArray(value) ? value.join(', ') : String(value),
      })
    }

    /* ===== COMMON ===== */
    push('Brand', product.brand)
    push('Model', product.model)
    push('Warranty', fields.warranty)

    switch (product.productType) {
      case ENUM_PRODUCT_TYPE.SMART_WATCHES:
        push('Type', fields.type)
        push('Operating System', fields.os)
        push('Colors', fields.colors)
        push('Sizes', fields.sizes)
        push('Battery Life', fields.batteryLife && `${fields.batteryLife} hrs`)
        push('Water Resistance', fields.waterResistance)
        push('Cellular', fields.cellular ? 'Yes' : 'No')
        break

      case ENUM_PRODUCT_TYPE.CLOTHING:
        push('Material', fields.material)
        push('Colors', fields.colors)
        push('Sizes', fields.sizes)
        push('Season', fields.season)
        push('Fit', fields.fit)
        break

      case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
        push('Material', fields.material)
        push('Colors', fields.colors)
        push('Sizes', fields.sizes)
        push('Sole Material', fields.soleMaterial)
        push('Waterproof', fields.isWaterproof ? 'Yes' : 'No')
        push('Slip Resistant', fields.isSlipResistant ? 'Yes' : 'No')
        break

      case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
        // ================= 1. GENERAL INFO (সাধারণ তথ্য) =================
        // প্রথমে কাস্টমার জানতে চায় ফোনটি কবে এসেছে এবং স্ট্যাটাস কী
        push('Status', fields.status) // Available / Upcoming
        push('Release Date', fields.realiseDate)
        push('Official Warranty', fields.isOfficial ? 'Yes' : 'No')

        // ================= 2. BODY & DESIGN (বডি এবং ডিজাইন) =================
        // ফোনের ফিজিক্যাল গঠন কেমন
        push('Dimensions', fields.dimensions)
        push('Weight', fields.weight)
        push('Build Material', fields.bodyMaterial)
        push('SIM Type', fields.simType)
        push('IP Rating', fields.ipRating) // Water/Dust resistance
        push('Colors', fields.colors)

        // ================= 3. DISPLAY (ডিসপ্লে) =================
        // স্ক্রিন কোয়ালিটি খুব গুরুত্বপূর্ণ
        push('Display Type', fields.displayType) // AMOLED / IPS
        push('Display Size', fields.displaySize)
        push('Resolution', fields.resolution)
        push('Refresh Rate', fields.refreshRate)
        push('Protection', fields.protection)

        // ================= 4. PLATFORM & MEMORY (পারফরম্যান্স) =================
        // গেমার এবং হেভি ইউজারদের জন্য এই পার্ট
        push('Operating System', fields.operatingSystem)
        push('User Interface (UI)', fields.ui)
        push('Chipset', fields.chipset)
        push('CPU', fields.cpu)
        push('GPU', fields.gpu)
        push('RAM Options', fields.ram)
        push('Storage (ROM)', fields.rom)
        push('Card Slot', fields.memoryCardSlot)
        push('AnTuTu Score', fields.antutuScore)

        // ================= 5. MAIN CAMERA (পেছনের ক্যামেরা) =================
        push('Rear Camera', fields.rearCamera)
        push('Camera Features', fields.cameraFeatures)
        push('Video Recording', fields.videoRecording)

        // ================= 6. SELFIE CAMERA (সামনের ক্যামেরা) =================
        push('Front Camera', fields.frontCamera)
        push('Front Video Rec', fields.frontVideoRec)

        // ================= 7. SOUND & MULTIMEDIA (সাউন্ড) =================
        push('Loudspeaker', fields.loudspeakerType)
        push('3.5mm Jack', fields.has3_5mmJack ? 'Yes' : 'No')

        // ================= 8. CONNECTIVITY (কানেক্টিভিটি) =================
        push('Network Technology', fields.networkTech) // 5G/4G
        push('WLAN (WiFi)', fields.wifi)
        push('Bluetooth', fields.bluetooth)
        push('GPS/Navigation', 'Yes') // সাধারণত সব ফোনেই থাকে, ম্যানুয়ালি বা ডাটা থেকে দিতে পারেন
        push('NFC', fields.nfc ? 'Yes' : 'No')
        push('Infrared Port', fields.infraredPort ? 'Yes' : 'No')
        push('Radio', fields.radio ? 'Yes' : 'No')
        push('USB', fields.usb)

        // ================= 9. BATTERY & CHARGING (ব্যাটারি) =================
        push('Battery Capacity', fields.batteryCapacity)
        push('Charging Speed', fields.chargingWatt)
        push('Wireless Charging', fields.wirelessCharging ? 'Yes' : 'No')

        // ================= 10. FEATURES & OTHERS (অন্যান্য) =================
        push('Sensors', fields.sensors)
        push('Box Content', fields.boxContent)

        break

      case ENUM_PRODUCT_TYPE.COMPUTERS_LAPTOPS:
        push('Processor', fields.processor)
        push('GPU', fields.gpu)
        push('Ports', fields.ports)
        push('RAM Options', fields.ram)
        push('ROM Options', fields.rom)
        break

      default:
        break
    }

    return specs
  }, [product, fields])
}
