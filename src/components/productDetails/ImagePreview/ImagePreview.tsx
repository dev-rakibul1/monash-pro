'use client'

import React, { useCallback, useRef, useState } from 'react'
// LightGallery Imports
import { LightGallery as ILightGallery } from 'lightgallery/lightgallery'
import lgThumbnail from 'lightgallery/plugins/thumbnail'
import lgZoom from 'lightgallery/plugins/zoom'
import LightGallery from 'lightgallery/react'

// LightGallery Base CSS (Required global styles for the lightbox to work)
import 'lightgallery/css/lg-thumbnail.css'
import 'lightgallery/css/lg-zoom.css'
import 'lightgallery/css/lightgallery.css'
import Image from 'next/image'

interface GalleryItem {
  src: string
  thumb: string
}

type IProps = {
  data?: {
    images?: string[]
  }
  width?: string | number
  height?: string | number
  className?: string
}

export const ImagePreview = ({
  data,
  width = '100%',
  height = '500px',
  className = '',
}: IProps) => {
  const images = data?.images || []

  // 1. Prepare Data
  const galleryItems: GalleryItem[] =
    images.length > 0
      ? images.map(img => ({ src: img, thumb: img }))
      : [
          {
            src: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
            thumb:
              'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
          },
          {
            src: 'https://images.pexels.com/photos/15286/pexels-photo.jpg',
            thumb: 'https://images.pexels.com/photos/15286/pexels-photo.jpg',
          },
        ]

  // 2. State for Active Image & Zoom
  const [activeIndex, setActiveIndex] = useState(0)
  const [showZoom, setShowZoom] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 })

  // 3. Refs
  const lightGalleryRef = useRef<ILightGallery | null>(null)
  const imageContainerRef = useRef<HTMLDivElement>(null)

  // 4. LightGallery Init
  const onInit = useCallback((detail: { instance: ILightGallery }) => {
    if (detail) {
      lightGalleryRef.current = detail.instance
    }
  }, [])

  // 5. Handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return

    const { left, top, width, height } =
      imageContainerRef.current.getBoundingClientRect()

    // Calculate mouse position as a percentage (0-100)
    const x = ((e.pageX - left) / width) * 100
    const y = ((e.pageY - top) / height) * 100

    setZoomPos({ x, y })
    setShowZoom(true)
  }

  const handleMouseLeave = () => {
    setShowZoom(false)
  }

  const openLightbox = () => {
    lightGalleryRef.current?.openGallery(activeIndex)
  }

  return (
    <div
      className={`flex flex-col gap-3 select-none ${className}`}
      style={{ width }}
    >
      {/* --- MAIN DISPLAY AREA --- */}
      <div
        ref={imageContainerRef}
        className="relative w-full border border-gray-200 rounded bg-white overflow-hidden cursor-zoom-in flex items-center justify-center group"
        style={{ height }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={openLightbox}
      >
        {/* Standard Image */}
        <Image
          width={300}
          height={300}
          src={galleryItems[activeIndex].src}
          alt="Product View"
          className="w-full h-full object-contain pointer-events-none transition-opacity duration-200"
        />

        {/* Zoom Overlay (Hidden by default, shown on hover via State) */}
        {showZoom && (
          <div
            className="absolute inset-0 z-10 pointer-events-none bg-white bg-no-repeat"
            style={{
              backgroundImage: `url(${galleryItems[activeIndex].src})`,
              // 200% size means 2x zoom. Adjust to 250% or 300% for deeper zoom.
              backgroundSize: '200%',
              backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
            }}
          />
        )}

        {/* Optional: 'Expand' Icon (Appears on Hover) */}
        <div className="absolute bottom-3 right-3 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </div>
      </div>

      {/* --- THUMBNAILS LIST --- */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {galleryItems.map((item, index) => (
          <div
            key={index}
            // Use flex-shrink-0 to prevent squishing if many images
            className={`
              w-16 h-16 flex-shrink-0 border rounded cursor-pointer transition-all duration-200
              ${
                index === activeIndex
                  ? 'border-orange-500 ring-1 ring-orange-500 opacity-100' // Active State
                  : 'border-gray-200 hover:border-orange-400 opacity-70 hover:opacity-100' // Inactive State
              }
            `}
            onMouseEnter={() => setActiveIndex(index)} // Alibaba 'Hover to Switch'
            onClick={() => setActiveIndex(index)}
          >
            <Image
              width={300}
              height={300}
              src={item.thumb}
              alt={`Thumb ${index}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* --- HIDDEN LIGHTGALLERY (Logic Controller) --- */}
      {/* We keep this hidden and trigger it programmatically via ref */}
      <div className="hidden">
        <LightGallery
          onInit={onInit}
          plugins={[lgZoom, lgThumbnail]}
          dynamic={true}
          dynamicEl={galleryItems}
          mode="lg-fade"
          download={false}
        />
      </div>
    </div>
  )
}
