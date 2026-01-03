'use client'

import { useGetSliderQuery } from '@/redux/APIs/slider/sliderAPIs'
import { ISlider } from '@/types/Common'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'

const HomeTopSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const { data, isLoading, isFetching } = useGetSliderQuery(true)
  // @ts-ignore
  const sliders: ISlider[] = data?.data || []

  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection)
      setCurrentIndex(
        prev => (prev + newDirection + sliders.length) % sliders.length
      )
    },
    [sliders.length]
  )

  useEffect(() => {
    if (sliders.length === 0 || isHovered) return
    const timer = setInterval(() => paginate(1), 6000)
    return () => clearInterval(timer)
  }, [sliders.length, isHovered, paginate])

  // --- Smooth Shimmer Skeleton ---
  if (isLoading || (isFetching && sliders.length === 0)) {
    return (
      <div className="w-full md:max-w-7xl mx-auto h-[40vh] md:h-[60vh] min-h-[350px] bg-[#ddd] rounded-sm overflow-hidden animate-pulse relative">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
        />
      </div>
    )
  }

  if (!sliders.length) return null
  const currentSlide = sliders[currentIndex]

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    }),
  }

  return (
    <section
      className="relative w-full md:max-w-7xl mx-auto overflow-hidden bg-[#0a0a0a] group sm:rounded-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ height: 'clamp(400px, 60vh, 600px)' }}
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full"
        >
          {/* Background */}
          <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: 'linear' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${currentSlide?.image})` }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent md:from-black/70" />

          {/* Content Layer */}
          <div className="relative h-full flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-24">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="max-w-2xl"
            >
              <span className="inline-block text-blue-500 font-black text-[10px] uppercase tracking-[0.5em] mb-4">
                Premium Edition
              </span>

              <h2 className="text-white text-3xl font-black leading-[1.1] uppercase tracking-tighter">
                {currentSlide?.title}
              </h2>

              <p className="mt-2 text-gray-300 text-xs sm:text-sm md:text-base max-w-lg font-medium leading-relaxed opacity-80 line-clamp-3">
                {currentSlide?.description}
              </p>

              <div className="mt-2">
                <button className="bg-white text-black px-6 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all duration-500">
                  Explore Now
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* --- FIXED ARROW BUTTONS --- */}
      <div className="hidden md:flex absolute inset-x-8 top-1/2 -translate-y-1/2 justify-between pointer-events-none z-50">
        <motion.button
          animate={{
            x: isHovered ? 0 : -20,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={() => paginate(-1)}
          className="pointer-events-auto w-12 h-12 flex items-center justify-center border border-white/10 bg-black/40 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors duration-300 rounded-sm"
        >
          <LeftOutlined />
        </motion.button>

        <motion.button
          animate={{
            x: isHovered ? 0 : 20,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={() => paginate(1)}
          className="pointer-events-auto w-12 h-12 flex items-center justify-center border border-white/10 bg-black/40 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors duration-300 rounded-sm"
        >
          <RightOutlined />
        </motion.button>
      </div>

      {/* Pagination Bars */}
      <div className="absolute bottom-8 left-6 sm:left-12 md:left-20 flex items-end gap-3 z-30">
        {sliders.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1)
              setCurrentIndex(index)
            }}
            className="relative h-10 w-1 group/dot"
          >
            <div
              className={`absolute bottom-0 w-full transition-all duration-500 rounded-full ${
                currentIndex === index
                  ? 'h-full bg-blue-600'
                  : 'h-2 bg-white/20'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Visual Timer Bar */}
      <motion.div
        key={`timer-${currentIndex}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 6, ease: 'linear' }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-blue-600 origin-left z-40"
      />
    </section>
  )
}

export default HomeTopSlider
