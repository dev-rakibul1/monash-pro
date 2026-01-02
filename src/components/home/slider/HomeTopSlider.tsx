'use client'

import { useGetSliderQuery } from '@/redux/APIs/slider/sliderAPIs'
import { ThemeColors } from '@/theme/color'
import { ISlider } from '@/types/Common'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { AnimatePresence, motion } from 'framer-motion'
import React, { useEffect, useState } from 'react'
import '../Home.css'

// --- Motion Variants for Navigation Buttons ---
const navButtonVariants = {
  hidden: (isRight: boolean) => ({
    opacity: 0,
    x: isRight ? 20 : -20,
    scale: 0.7,
  }),
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
}

// --- Motion Variants for Dots ---
const dotVariants = {
  active: {
    backgroundColor: ThemeColors.colorPrimary,
    width: 40,
    height: 8,
    transition: { type: 'spring', stiffness: 400, damping: 20 },
  },
  inactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    scale: 1,
    width: 8,
    transition: { duration: 0.3 },
  },
}

const FarmerSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  // Fetch only active sliders (true => ?isActive=true or ?active=true depending on your API)
  const { data, isLoading, isFetching, error } = useGetSliderQuery(true)

  // `sliders` safely points to the array inside response if present
  const sliders =
    (data &&
      // @ts-ignore
      (Array.isArray((data as ISlider)?.data)
        ? // @ts-ignore
          (data as ISlider)?.data
        : undefined)) ??
    undefined

  // Reset currentIndex when sliders change (for example, after fetch)
  useEffect(() => {
    if (sliders && sliders.length > 0) {
      setCurrentIndex((idx) => (idx >= sliders.length ? 0 : idx))
    } else {
      setCurrentIndex(0)
    }
  }, [sliders])

  // --- Auto-Slide Logic: only start when we have slides ---
  useEffect(() => {
    if (!sliders || sliders.length === 0) return undefined

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        sliders.length ? (prevIndex + 1) % sliders.length : 0
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [sliders])

  // Navigation handlers with safety checks
  const nextSlide = () => {
    if (!sliders || sliders.length === 0) return
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sliders.length)
  }

  const prevSlide = () => {
    if (!sliders || sliders.length === 0) return
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? sliders.length - 1 : prevIndex - 1
    )
  }

  const goToSlide = (index: number) => {
    if (!sliders || index < 0 || index >= sliders.length) return
    setCurrentIndex(index)
  }

  // Safe current slide
  const currentSlide =
    sliders && sliders.length > 0 ? sliders[currentIndex] : null
  const slideKey =
    (currentSlide && (currentSlide.id ?? currentIndex)) ??
    `empty-${currentIndex}`

  // Render states: loading, error, empty, or normal slider
  if (isLoading || isFetching) {
    return (
      <div
        className='slider-parent w-full md:mx-auto md:max-w-7xl'
        style={{ minHeight: 200 }}
      >
        {/* You can replace this with a skeleton */}
        <div className='flex items-center justify-center h-full'>
          Loading slider...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className='slider-parent w-full md:mx-auto md:max-w-7xl'
        style={{ minHeight: 200 }}
      >
        <div className='flex items-center justify-center h-full text-red-600'>
          Failed to load slider.
        </div>
      </div>
    )
  }

  if (!sliders || sliders.length === 0) {
    return (
      <div
        className='slider-parent w-full md:mx-auto md:max-w-7xl'
        style={{ minHeight: 200 }}
      >
        <div className='flex items-center justify-center h-full text-gray-600'>
          No sliders available.
        </div>
      </div>
    )
  }

  // --- MAIN SLIDER MARKUP (we have at least one slide) ---
  return (
    <div
      className='slider-parent w-full md:mx-auto md:max-w-7xl'
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        height: '60vh',
        minHeight: '200px',
      }}
    >
      <AnimatePresence mode='popLayout'>
        <motion.div
          key={slideKey}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.7, ease: [0.42, 0, 0.58, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${currentSlide?.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'start',
            color: '#fff',
            textAlign: 'left',
          }}
        >
          <div className='slider-article-wrap p-4 sm:p-8 md:p-12'>
            <motion.h4
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className='text-sm sm:text-lg md:text-xl lg:text-[22px]'
              style={{
                fontWeight: 500,
                textShadow: '0 2px 5px rgba(0, 0, 0, 0.7)',
              }}
            >
              {currentSlide?.title}
            </motion.h4>

            <motion.h1
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-2xl sm:text-4xl md:text-5xl lg:text-[45px]'
              style={{
                fontWeight: 700,
                textShadow: '0 2px 5px rgba(0, 0, 0, 0.7)',
                marginTop: '10px',
              }}
            >
              {currentSlide?.title}
            </motion.h1>

            <motion.p
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className='text-xs sm:text-sm md:text-base lg:text-[19px] hidden sm:block'
              style={{
                marginTop: '0.5rem',
                textShadow: '0 1px 3px rgba(0, 0, 0, 0.7)',
              }}
            >
              {currentSlide?.description}
            </motion.p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div
        className='slider-dots-wrap'
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '8px',
          zIndex: 11,
        }}
      >
        {sliders.map((_: ISlider, index: number) => (
          <motion.button
            key={index}
            onClick={() => goToSlide(index)}
            animate={currentIndex === index ? 'active' : 'inactive'}
            variants={dotVariants}
            style={{
              height: '8px',
              minWidth: '8px',
              borderRadius: '5px',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              boxShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}
          />
        ))}
      </div>

      {/* Prev */}
      <motion.button
        className='prev-nav'
        onClick={prevSlide}
        custom={false}
        variants={navButtonVariants}
        initial='hidden'
        animate={isHovered ? 'visible' : 'hidden'}
        style={{
          position: 'absolute',
          top: '50%',
          left: '5px',
          transform: 'translateY(-50%)',
          background: ThemeColors.bgWhite,
          color: ThemeColors.colorPrimary,
          border: 'none',
          borderRadius: '50%',
          padding: '8px',
          cursor: 'pointer',
          width: '40px',
          height: '40px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          zIndex: 10,
        }}
      >
        <LeftOutlined style={{ fontSize: '14px' }} />
      </motion.button>

      {/* Next */}
      <motion.button
        className='next-nav'
        onClick={nextSlide}
        custom={true}
        variants={navButtonVariants}
        initial='hidden'
        animate={isHovered ? 'visible' : 'hidden'}
        style={{
          position: 'absolute',
          top: '50%',
          right: '5px',
          transform: 'translateY(-50%)',
          background: ThemeColors.bgWhite,
          color: ThemeColors.colorPrimary,
          border: 'none',
          borderRadius: '50%',
          padding: '8px',
          cursor: 'pointer',
          width: '40px',
          height: '40px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          zIndex: 10,
        }}
      >
        <RightOutlined style={{ fontSize: '14px' }} />
      </motion.button>
    </div>
  )
}

export default FarmerSlider
