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
        // আপনার প্যাটার্ন অনুযায়ী সব মোবাইল ফিল্ড এখানে যোগ করা হলো
        push('Official Release', fields.isOfficial ? 'Yes' : 'No')
        push('Realise Date', fields.realiseDate)
        push('Status', fields.status)
        push('Operating System', fields.operatingSystem)
        push('User Interface', fields.ui)
        push('AnTuTu Score', fields.antutuScore)
        push('Battery Capacity', fields.batteryCapacity)
        push('Charging Watt', fields.chargingWatt)
        push('Wireless Charging', fields.wirelessCharging ? 'Yes' : 'No')
        push('Chipset', fields.chipset)
        push('CPU', fields.cpu)
        push('GPU', fields.gpu)
        push('Display Size', fields.displaySize)
        push('Display Type', fields.displayType)
        push('Resolution', fields.resolution)
        push('Refresh Rate', fields.refreshRate)
        push('Protection', fields.protection)
        push('Rear Camera', fields.rearCamera)
        push('Front Camera', fields.frontCamera)
        push('Camera Features', fields.cameraFeatures)
        push('Video Recording', fields.videoRecording)
        push('Front Video Recording', fields.frontVideoRec)
        push('Body Material', fields.bodyMaterial)
        push('Dimensions', fields.dimensions)
        push('Weight', fields.weight)
        push('SIM Type', fields.simType)
        push('Network Tech', fields.networkTech)
        push('Wifi', fields.wifi)
        push('Bluetooth', fields.bluetooth)
        push('USB', fields.usb)
        push('IP Rating', fields.ipRating)
        push('Memory Card Slot', fields.memoryCardSlot)
        push('Loudspeaker', fields.loudspeakerType)
        push('NFC', fields.nfc ? 'Yes' : 'No')
        push('3.5mm Jack', fields.has3_5mmJack ? 'Yes' : 'No')
        push('Infrared Port', fields.infraredPort ? 'Yes' : 'No')
        push('Radio', fields.radio ? 'Yes' : 'No')
        push('Colors', fields.colors)
        push('Sensors', fields.sensors)
        push('Box Content', fields.boxContent)
        // RAM/ROM options যদি আপনার product অবজেক্টে থাকে তবে নিচের গুলো থাকবে
        push('RAM Options', fields.ram)
        push('ROM Options', fields.rom)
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
