'use client'

import {
  EyeOutlined,
  ShoppingCartOutlined,
  StarFilled,
} from '@ant-design/icons'
import { Button, Skeleton } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Swiper Imports
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

// Swiper Styles
import 'swiper/css'
import 'swiper/css/navigation'

import { useGetRendomCatagoryProductQuery } from '@/redux/APIs/products/ProductsAPIs'
import { IProduct } from '@/types/type.product'

const fallbackImg =
  'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg'

const ProductSlider = ({ data }: { data?: IProduct }) => {
  const categoryId = data?.categoryId
  const {
    data: productData,
    isLoading,
    isError,
  } = useGetRendomCatagoryProductQuery(categoryId as string, {
    skip: !categoryId,
  })

  const products = (productData?.data as IProduct[]) || []
  const pathName = usePathname()
  const getPageTitle = () =>
    pathName?.split('/').filter(Boolean)[0] || 'products'

  if (isLoading)
    return (
      <div className="flex gap-2 p-4 overflow-hidden">
        {[...Array(7)].map((_, i) => (
          <Skeleton.Button
            key={i}
            active
            style={{ width: 140, height: 200, borderRadius: '12px' }}
          />
        ))}
      </div>
    )

  if (isError || products.length === 0) return null

  return (
    <div className="py-6 px-2 max-w-[1600px] mx-auto group/slider relative overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 px-2">
        <h2 className="text-sm md:text-base font-bold text-gray-800 tracking-tight flex items-center gap-2">
          <span className="w-1 h-4 bg-blue-600 rounded-sm inline-block"></span>
          Related Products
        </h2>
        <Link
          href={`/${getPageTitle()}`}
          className="text-[10px] font-bold text-blue-500 hover:text-blue-700 transition-colors uppercase tracking-tighter"
        >
          View All
        </Link>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={8}
        slidesPerView={2}
        navigation
        grabCursor={true}
        speed={800} // Smoothness of the slide transition
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        breakpoints={{
          480: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
          1280: { slidesPerView: 6 },
          1536: { slidesPerView: 7 },
        }}
        className="!static" // Needed for absolute arrows to work correctly
      >
        {products.map(item => {
          const sPrice = item?.sellingPrice ?? 0
          const bPrice = item?.basePrice ?? 0
          const discount =
            bPrice > sPrice ? Math.round(((bPrice - sPrice) / bPrice) * 100) : 0

          return (
            <SwiperSlide key={item?.id}>
              <div className="group bg-white rounded-sm border border-gray-100 transition-all duration-500 hover:shadow-lg overflow-hidden h-full">
                {/* Image Area with Smooth Blur Hover */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-50">
                  <Image
                    src={item?.images?.[0] || item?.thumbnail || fallbackImg}
                    alt={item?.name || 'product'}
                    fill
                    sizes="(max-width: 768px) 33vw, 15vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Glassmorphism Blur Overlay */}
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <Link
                      href={`/${getPageTitle()}/details/${item?.id}`}
                      className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75"
                    >
                      <button className="w-9 h-9 bg-blue-600 text-white rounded-sm flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors">
                        <EyeOutlined className="text-sm" />
                      </button>
                    </Link>
                  </div>

                  {discount > 0 && (
                    <span className="absolute top-1.5 left-1.5 bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded shadow-sm">
                      -{discount}%
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-2">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-[8px] font-bold text-blue-500 uppercase truncate tracking-widest">
                      {item?.brand || 'Premium'}
                    </span>
                    <span className="text-[8px] font-bold text-yellow-500 flex items-center gap-0.5">
                      <StarFilled className="text-[7px]" />{' '}
                      {item?.rating || '5.0'}
                    </span>
                  </div>

                  <h3 className="text-[11px] font-semibold text-gray-700 truncate mb-1 group-hover:text-blue-600 transition-colors leading-tight">
                    {item?.name}
                  </h3>

                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-[13px] font-black text-gray-900">
                      ${sPrice}
                    </span>
                    {discount > 0 && (
                      <span className="text-[9px] text-gray-400 line-through">
                        ${bPrice}
                      </span>
                    )}
                  </div>

                  <Button
                    type="primary"
                    block
                    size="small"
                    icon={<ShoppingCartOutlined className="text-[10px]" />}
                    className="!h-7 !text-[10px] !rounded-sm !font-bold !bg-blue-600 hover:!scale-[1.02] active:!scale-95 transition-all !border-none"
                    disabled={item?.stock === 0}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </SwiperSlide>
          )
        })}
      </Swiper>

      {/* CUSTOM SWIPER ARROWS: Slide-in Smooth Animation */}
      <style jsx global>{`
        /* Smooth Slide-in Arrows */
        .swiper-button-prev {
          left: -50px !important; /* Start hidden outside */
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
        .swiper-button-next {
          right: -50px !important; /* Start hidden outside */
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }

        /* Show arrows on section hover */
        .group\/slider:hover .swiper-button-prev {
          left: 10px !important;
        }
        .group\/slider:hover .swiper-button-next {
          right: 10px !important;
        }

        .swiper-button-next,
        .swiper-button-prev {
          width: 34px !important;
          height: 34px !important;
          background: white !important;
          border-radius: 50% !important;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15) !important;
          color: #2563eb !important;
          border: 1px solid #f0f0f0 !important;
        }

        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 12px !important;
          font-weight: 900;
        }

        /* Prevent arrow flickering */
        .swiper-button-disabled {
          opacity: 0 !important;
          pointer-events: none;
        }

        /* Smooth Pagination */
        .swiper-pagination-bullet {
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  )
}

export default ProductSlider
